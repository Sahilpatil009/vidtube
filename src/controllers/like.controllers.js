import mongoose, {isValidObjectId} from "mongoose"
import {Like} from "../models/like.model.js"
import {ApiError} from "../utils/ApiError.js"
import {ApiResponse} from "../utils/ApiResponse.js"
import {asyncHandler} from "../utils/asyncHandler.js"

const toggleVideoLike = asyncHandler(async (req, res) => {
    const {videoId} = req.params
    //TODO: toggle like on video
    const video = await Like.findOne({video: videoId, user: req.user._id})
    if(!video) {
        throw new ApiError(404, "Video not found")
    }
    await video.remove()
    return res.status(200).json(new ApiResponse(200, { liked: false }, "Video unliked successfully"))

})

const toggleCommentLike = asyncHandler(async (req, res) => {
    const {commentId} = req.params
    //TODO: toggle like on comment
    const comment = await Like.findOne({comment: commentId, user: req.user._id})
    if(!comment) {
        throw new ApiError(404, "Comment not found")
    }
    await comment.remove()
    return res.status(200).json(new ApiResponse(200, { liked: false }, "Comment unliked successfully"))
})

const toggleTweetLike = asyncHandler(async (req, res) => {
    const {tweetId} = req.params
    //TODO: toggle like on tweet
    const tweet = await Like.findOne({tweet: tweetId, user: req.user._id})
    if(!tweet) {
        throw new ApiError(404, "Tweet not found")
    }   
    await tweet.remove()
    return res.status(200).json(new ApiResponse(200, { liked: false }, "Tweet unliked successfully"))
}
)

const getLikedVideos = asyncHandler(async (req, res) => {
    //TODO: get all liked videos
    const likedVideos = await Like.find({ user: req.user._id, video: { $exists: true } }).populate("video")

    if(likedVideos.length === 0) {
        throw new ApiError(404, "No liked videos found")
    }   
    return res.status(200).json(new ApiResponse(200, likedVideos, "Liked videos retrieved successfully"))
})

export {
    toggleCommentLike,
    toggleTweetLike,
    toggleVideoLike,
    getLikedVideos
}