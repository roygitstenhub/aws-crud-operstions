import { Upload } from "@aws-sdk/lib-storage";
import { S3Client } from "@aws-sdk/client-s3";
import { createReadStream } from "node:fs"


const s3Client = new S3Client()
const fileReadStream = createReadStream("C:\\Users\\Asus\\OneDrive\\Pictures\\Screenshots\\kombo.png")
const upload = new Upload({
    client:s3Client,
    params:{
        Bucket:'bucket-roysten-nodejs',
        Key:'kombo.png',
        Body:fileReadStream,
        ContentType:'image/png'
    }
})

upload.on('httpUploadProgress',(progress)=>{
    console.log(Math.round(progress.loaded / progress.total)*100)
    console.log(`${((progress.loaded / progress.total)*100).toFixed(2)}% uploaded`)
})

const response = await  upload.done()

console.log(response)