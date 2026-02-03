import path from "path";
import multer from "multer";

// create a disk storage engine
export const diskStorage = multer.diskStorage({
  destination: "public/uploads/",
  filename: (_req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const extension = path.extname(file.originalname);
    cb(null, file.fieldname + "-" + uniqueSuffix + extension); // image-13103o131p3o131.png
  },
});

export const memoryStorage = multer.memoryStorage();

export const upload = (storage: multer.StorageEngine) => {
  return multer({
    storage,
    limits: {
      fileSize: 1024 * 1024 * 5, // 5MB
      files: 1,
      fields: 1,
    },
    fileFilter: (_req, file, cb) => {
      if (file.mimetype === "image/jpeg" || file.mimetype === "image/png") {
        cb(null, true);
      } else {
        cb(new Error("Only JPEG and PNG files are allowed!"));
      }
    },
  });
};

// export const upload = ({
//   target = "localdisk",
// }: {
//   target?: TargetLocation;
// }) => {
//   if (target === "localdisk") {
//     return multer({
//       storage,
//       limits: {
//         fileSize: 1024 * 1024 * 5, // 5MB
//         files: 1,
//         fields: 1,
//       },
//       fileFilter: (_req, file, cb) => {
//         if (file.mimetype === "image/jpeg" || file.mimetype === "image/png") {
//           cb(null, true);
//         } else {
//           cb(new Error("Only JPEG and PNG files are allowed!"));
//         }
//       },
//     }).single("image");
//   }

//   // Target is cloudinary
//   const upload = multer({ storage: multer.memoryStorage() });
//   return async (req: Request, res: Response, next: NextFunction) => {
//     // running the middleware
//     await runMiddleware(req, res, upload.single("image"));

//     // check file
//     console.log("req.file", req.file);
//     if (!req.file) {
//       return res.status(400).json({
//         error: "No file uploaded",
//       });
//     }

//     // convert buffer to base64 to dataURI
//     const base64Image = Buffer.from(req.file.buffer).toString("base64");
//     const dataURI = `data:${req.file.mimetype};base64,${base64Image}`;

//     // upload to cloudinary
//     const result = await cloudinary.uploader.upload(dataURI, {
//       folder: "profile-images",
//       resource_type: "image",
//     });
//     console.log("cloudinary-result", result);

//     // add image url to req.body
//     req.body.image = result.secure_url;

//     // proceed to the next middleware
//     return next();
//   };
// };
