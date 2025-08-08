const conf = {
    appwiteUrl: String(import.meta.env.VITE_APPWRITE_URL),
    databaseID: String(import.meta.env.VITE_APPWRITE_DATABASE_ID),
    projectID: String(import.meta.env.VITE_APPWRITE_PROJECT_ID),
    bucketID: String(import.meta.env.VITE_APPWRITE_BUCKET_ID)
}

export default conf 