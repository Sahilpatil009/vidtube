import {Router} from "express"
import { registerUser, logoutUser, loginUser, refreshAccessToken, changeCurrentPassword, getCurrentUser, updateAccountDetails, getUserChannelProfile, updatUserAvatar, updateCoverImage, getWatchHistory } from "../controllers/user.controllers.js"
import { upload } from "../middlewares/multer.middleware.js"
import {verifyJWT} from "../middlewares/auth.middlewares.js"

const router = Router()

router.route("/register").post(
    upload.fields([
        {
            name: "avatar",
            maxCount: 1
        },{
            name: "coverImage",
            maxCount: 1
        }
    ]),
    registerUser)


// unsecured routes

router.route("/login").post(loginUser)
router.route("/refresh-token").post(refreshAccessToken)

// secured routes

router.route("/logout").post(verifyJWT, logoutUser)
router.route("/change-password").post(verifyJWT, changeCurrentPassword)
router.route("/current-user").get(verifyJWT, getCurrentUser)
router.route("/update-account").put(verifyJWT, updateAccountDetails)
router.route("/channel/:username").get(verifyJWT, getUserChannelProfile)
router.route("/avatar").patch(verifyJWT, upload.single("avatar"), updatUserAvatar)
router.route("/cover-image").patch(verifyJWT, upload.single('coverImage'), updateCoverImage)
router.route("/history").get(verifyJWT, getWatchHistory)

export default router
