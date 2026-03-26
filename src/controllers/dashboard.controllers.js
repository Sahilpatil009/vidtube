import mongoose from "mongoose"
import {Video} from "../models/video.model.js"
import {Subscription} from "../models/subscription.model.js"
import {Like} from "../models/like.model.js"
import {ApiError} from "../utils/ApiError.js"
import {ApiResponse} from "../utils/ApiResponse.js"
import {asyncHandler} from "../utils/asyncHandler.js"

const getChannelStats = asyncHandler(async (req, res) => {
    // TODO: Get the channel stats like total video views, total subscribers, total videos, total likes etc.
    const channelId = req.params.channelId

    // Get total videos
    const totalVideos = await Video.countDocuments({ uploader: channelId })

    // Get total subscribers
    const totalSubscribers = await Subscription.countDocuments({ channel: channelId })

    // Get total likes
    const totalLikes = await Like.countDocuments({ video: { $exists: true }, user: channelId })

    return res.status(200).json(new ApiResponse(200, { totalVideos, totalSubscribers, totalLikes }, "Channel stats retrieved successfully"))

})

const getChannelVideos = asyncHandler(async (req, res) => {
    // TODO: Get all the videos uploaded by the channel
    const channelId = req.params.channelId

    const videos = await Video.find({ uploader: channelId }).populate("uploader", "name").sort({ createdAt: -1 })

    if(!videos) {
        throw new ApiError(404, "No videos found for this channel")
    }
    return res.status(200).json(new ApiResponse(200, videos, "Channel videos retrieved successfully"))

})

export {
    getChannelStats, 
    getChannelVideos
    }