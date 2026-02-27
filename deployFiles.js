const fs = require('fs')
const path = require('path')
const archiver = require('archiver')
async function zipFolder(sourceFolder, zipFilePath) {
    return new Promise((resolve, reject) => {
        const output = fs.createWriteStream(zipFilePath)

        const archive = archiver('zip', {
            zlib: { level: 6 },
        })

        output.on('close', () => {
            console.log(`Архив создан: ${zipFilePath}`)
            resolve()
        })

        archive.on('warning', (err) => {
            if (err.code === 'ENOENT') {
                console.warn('Предупреждение:', err)
            } else {
                reject(err)
            }
        })

        archive.on('error', (err) => reject(err))

        archive.pipe(output)

        archive.directory(sourceFolder, path.basename(sourceFolder))
        archive.finalize()
    })
}
async function init() {
    try {
        await zipFolder(`./dist`, `dist.zip`)
    } catch (e) {
        console.log(e)
    }
}

init()
