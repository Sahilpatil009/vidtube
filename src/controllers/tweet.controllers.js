import mongoose, { isValidObjectId } from "mongoose"
import {Tweet} from "../models/tweet.model.js"
import {User} from "../models/user.model.js"
import {ApiError} from "../utils/ApiError.js"
import {ApiResponse} from "../utils/ApiResponse.js"
import {asyncHandler} from "../utils/asyncHandler.js"

const createTweet = asyncHandler(async (req, res) => {
    //TODO: create tweet
    const {content} = req.body
    if(!content) throw new ApiError(400, "Content is required")
    const tweet = await Tweet.create({
        content,
        owner: req.user._id
    })

    if(!tweet) throw new ApiError(500, "Failed to create tweet")
    res.status(201).json(new ApiResponse(true, "Tweet created successfully", tweet))
})

const getUserTweets = asyncHandler(async (req, res) => {
    // TODO: get user tweets
    const {userId} = req.params
    const tweets = await Tweet.find({owner: userId})
    if(!tweets) throw new ApiError(404, "No tweets found for this user")
    res.status(200).json(new ApiResponse(true, "User tweets fetched successfully", tweets))
})

const updateTweet = asyncHandler(async (req, res) => {
    //TODO: update tweet
    const {tweetId} = req.params
    const {content} = req.body
    if(!content) throw new ApiError(400, "Content is required")
    const tweet = await Tweet.findByIdAndUpdate(tweetId, {content}, {new: true})
    if(!tweet) throw new ApiError(404, "Tweet not found")
    res.status(200).json(new ApiResponse(true, "Tweet updated successfully", tweet))

})

const deleteTweet = asyncHandler(async (req, res) => {
    //TODO: delete tweet
    const {tweetId} = req.params
    const tweet = await Tweet.findByIdAndDelete(tweetId)
    if(!tweet) throw new ApiError(404, "Tweet not found")
    res.status(200).json(new ApiResponse(true, "Tweet deleted successfully", tweet))
})

export {
    createTweet,
    getUserTweets,
    updateTweet,
    deleteTweet
}