import {asyncHandler} from "../utils/asyncHandler.js"
import {ApiError} from "../utils/ApiError.js"
import {User} from "../models/user.model.js"
import { uploadCloudinary } from "../utils/cloudinary.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { deleteFromCloudinary } from "../utils/cloudinary.js"
import jwt from "jsonwebtoken"

const registerUser = asyncHandler( async(req, res) => {
    const {fullName, email, username, password} = req.body

    // validation
    if(
        [fullName, email, username, password].some((field) => field?.trim() === "")                     // ?. - optional chaining in JavaScript
    ) {
        throw new ApiError(404, "All field are required")
    }

    const existedUser=await User.findOne({
        $or: [{username}, {email}]
    })

    if(existedUser) {
        throw new ApiError(409, "User with email or username already exists")
    }

    const avatarLocalPath = req.files?.avatar?.[0]?.path
    const coverLocalPath = req.files?.coverImage?.[0]?.path

    if(!avatarLocalPath) {
        throw new ApiError(400, "Avatar file is missing")
    }

    
    const avatar = await uploadCloudinary(avatarLocalPath)
    let coverImage = ""

    if (!avatar?.url) {
        throw new ApiError(500, "Avatar upload failed")
    }

    if(coverLocalPath) {
        coverImage = await uploadCloudinary(coverLocalPath)
    }

    try {
        const user = await User.create({
            fullName,
            email,
            username: username.toLowerCase(),
            avatar: avatar.url,
            coverImage: coverImage?.url || "",
            password
        })
    
        const createdUser = await User.findById(user._id).select(
            "-password -refreshToken"
        )
    
        if(!createdUser) {
            throw new ApiError(500, "Something went wrong while registering a user")
        }
        
        return res
        .status(201)
        .json(
            new ApiResponse(200, createdUser, "User registered successfully")
        )
    } catch (error) {
        console.log("User creation failed ")
        if (avatar) {
            await deleteFromCloudinary(avatar.public_id)
        }
        
        if(coverImage) {
            await deleteFromCloudinary(coverImage.public_id)
        }

        throw new ApiError(500, "Something went wrong while registering a user and images were deleted")
    }
    
})


const generateAccessAndRefreshToken = async (userId) => {
    try {
        const user = await User.findById(userId)
    
        if(!user) {
            return new ApiError(404, "User not found for generating acess and refresh token")
        }
    
        const accessToken = user.generateAccessToken();
        const refreshToken = user.generateRefreshToken();
    
        user.refreshToken = refreshToken
        await user.save({validateBeforeSave: false})
    
        return {accessToken, refreshToken}
    } catch (error) {
        return new ApiError(500, "Something went wrong while generating access and refresh token")
    }
}

const loginUser = asyncHandler( async (req, res) => {
    // get data from body

    const {email, username, password} = req.body

    if(!email) {
        throw new ApiError(400, "Email is required")
    }

    const user = User.findOne({                          // I want to find user either based on username or email
        $or: [{username}, {email}]
    })

    if(!user) {
        throw new ApiError(404, "User not found")
    }

    const isPasswordValid = await user.isPasswordCorrect(password)

    if(!isPasswordValid) {
        throw new ApiError(401, "Invalid credintials")
    }

    const {accessToken, refreshToken} = await generateAccessAndRefreshToken(user._id)

    const loggedInUser = await User.findById(user._id).select("-password -refreshToken")

    if(!loggedInUser) {
        throw new ApiError(404, "User not found")
    }

    const options = {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production"
    }

    return res
        .status(200)
        .cookie("accessToken", accessToken, options)
        .cookie("refreshToken", refreshToken, options)
        .json(200, loggedInUser, "User logged in successfully")
})

const refreshAccessToken = asyncHandler(async(req, res)=>{
    const incomingRefreshToken = req.cookies.refreshToken || req.body.refreshToken

    if(!incomingRefreshToken) {
        throw new ApiError(401, "Refresh token is required")
    }

    try {
        const decodedToken = jwt.verify(incomingRefreshToken, process.env.REFRESH_TOKEN_SECRET)

        const user = await User.findOne(decodedToken?._id)

        if(!user) {
            throw new ApiError(404, "Invalid refresh token")
        }

        if(incomingRefreshToken !== user?.refreshToken) {
            throw new ApiError(401, "Invalid refresh token")
        }

        const options = {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production"
        }

        const {accessToken, refreshToken: newRefreshToken} = await generateAccessAndRefreshToken(user._id)
        
        return res  
            .status(200)
            .cookie("accessToken", accessToken, options)
            .cookie("newRefreshToken", newRefreshToken, options)
            .json(new ApiResponse(200, {accessToken, refreshToken: newRefreshToken}, "Access token refreshed successfully"))

    } catch (error) {
        throw new ApiError(500, "Something went wrong while refreshing access token")
    }
})

const logoutUser = asyncHandler(async (req, res) => {
    await User.findByIdAndUpdate(
        req.user._id,
        {
            $set: {
                refreshToken: undefined,
            }
        },
        {
            new: true 
        }
    )

    const options = {
        httpOnly: true,
        secure: process.env.NODE_ENV ==="production"
    }

    return res
        .status(200)
        .clearCookie("accessToken", options)
        .clearCookie("refreshToken", options)
        json(new ApiResponse(200,{}, "User logged out successfully"))
})
export {
    registerUser,
    loginUser,
    refreshAccessToken,
    logoutUser
}