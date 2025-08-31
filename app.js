import {PutBucketPolicyCommand, GetPublicAccessBlockCommand,CreateBucketCommand, DeletePublicAccessBlockCommand, ListBucketsCommand, S3Client, PutPublicAccessBlockCommand, ListObjectsV2Command,HeadObjectCommand,GetObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";
import { createReadStream, createWriteStream } from "node:fs"

const s3Client = new S3Client();

//LISTING BUCKET
// const command = new ListBucketsCommand();

//CREATING BUCKET
// const command = new CreateBucketCommand({
//     Bucket:"bucket-roysten-nodejs"
// })

//GETTING PERMISSION LIST
// const command = new GetPublicAccessBlockCommand({
//     Bucket:"bucket-roysten-nodejs"
// })

//DELETING THE BUCKET POLICY
// const command = new DeletePublicAccessBlockCommand({
//     Bucket:"bucket-roysten-nodejs"
// })

//UPDATING THE BUCKET POLICY
// const command = new PutPublicAccessBlockCommand({
//     Bucket:"bucket-roysten-nodejs",
//     PublicAccessBlockConfiguration:{
//         BlockPublicAcls:true,
//         IgnorePublicAcls:true,
//         BlockPublicPolicy:true,
//         RestrictPublicBuckets:true,
//     }
// })

//SETTING BUCKET POLICY
// const policy = {
//   Version: "2012-10-17",
//   Statement: [
//     {
//       Sid: "PublicReadGetObject",
//       Effect: "Allow",
//       Principal: "*",
//       Action: "s3:GetObject",
//       Resource: "arn:aws:s3:::bucket-roysten-nodejs/*",
//     },
//   ],
// };

// const command = new PutBucketPolicyCommand({
//   Bucket: "bucket-roysten-nodejs",
//   Policy: JSON.stringify(policy),
// });

//LISTING OBJECT IN BUCKET
// const command = new ListObjectsV2Command({
//   Bucket: "bucket-roysten-nodejs",
// //   Prefix: "optional/path/",
// });


// const command = new HeadObjectCommand({
//   Bucket: "bucket-roysten-nodejs",
//   Key: "ROYSTEN_GONSALVES.pdf",
// });

//GET
// const command = new GetObjectCommand({
//  Bucket: "bucket-roysten-nodejs",
//   Key: "ROYSTEN_GONSALVES.pdf",
// });
// const response = await s3Client.send(command);
// const writeStream = createWriteStream("hello.pdf")
// response.Body.pipe(writeStream)

//UPLOAD
// const fileReadStream = createReadStream('app.js')
// const command = new PutObjectCommand({
//     Bucket:"bucket-roysten-nodejs",
//     Key:"app.js",
//     Body:fileReadStream,
//     ContentType:'text/javascript'
// })

const response = await s3Client.send(command);
console.log(response)

