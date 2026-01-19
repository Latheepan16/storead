const express = require("express");
const multer = require("multer");
const path = require("path");

const app = express();

// =====================
// MIDDLEWARE
// =====================
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use("/uploads", express.static("uploads"));

app.set("view engine", "ejs");

// =====================
// TEMP DATABASE
// =====================
let posts = [];

// =====================
// MULTER CONFIG
// =====================
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads");
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + "_" + file.originalname);
    }
});

const upload = multer({ storage });

// =====================
// ROUTES
// =====================

// home
app.get("/", (req, res) => {
    res.redirect("/feed");
});

// create page
app.get("/create", (req, res) => {
    res.render("create");
});

// CREATE POST
app.post(
    "/create",
    upload.fields([
        { name: "thumbnail", maxCount: 1 },
        { name: "images", maxCount: 10 }
    ]),
    (req, res) => {

        // safety check
        if (!req.files || !req.files.thumbnail) {
            return res.send("Thumbnail is required");
        }

        const post = {
            id: Date.now(),
            title: req.body.title,
            content: req.body.content,

            thumbnail: "/uploads/" + req.files.thumbnail[0].filename,

            images: req.files.images
                ? req.files.images.map(f => "/uploads/" + f.filename)
                : []
        };

        posts.unshift(post);
        res.redirect("/feed");
    }
);

// FEED PAGE
app.get("/feed", (req, res) => {
    res.render("feed", { posts });
});

// FULL STORY PAGE
app.get("/story/:id", (req, res) => {
    const post = posts.find(p => p.id == req.params.id);

    if (!post) return res.send("Story not found");

    res.render("story", { post });
});

// =====================
// SERVER
// =====================
app.listen(3000, () => {
    console.log("🔥 StoREAD running at http://localhost:3000");
});
