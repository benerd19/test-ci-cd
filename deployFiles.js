const fs = require('fs')
const path = require('path')
const archiver = require('archiver')
// const { default: axios } = require('axios')
// require('dotenv').config()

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
        // archive.file('./CHANGELOG.md', { name: 'CHANGELOG.md' })
        archive.finalize()
    })
}
async function init() {
    try {
        // const version = process.argv[2]
        await zipFolder(`./dist`, `dist.zip`)

        // const downloadPath = 'pistachio/'
        // const url = `https://cloud-api.yandex.net/v1/disk/resources/upload?path=${downloadPath}v${process.argv[2]}.zip&overwrite=true`
        // const getResponse = await axios.get(url, {
        //     headers: {
        //         Authorization: 'OAuth ' + TOKEN,
        //     },
        // })

        // console.log(getResponse.data.href)
        // const uploadUrl = getResponse.data.href
        // const uploadResponse = await axios.put(uploadUrl, fs.createReadStream(`./release/v${process.argv[2]}.zip`), {
        //     headers: {
        //         'Content-Type': 'application/zip',
        //     },
        // })
        // console.log(uploadResponse.data)

        // const shareResponse = await axios.put(
        //     `https://cloud-api.yandex.net/v1/disk/resources/publish?path=pistachio/v${process.argv[2]}.zip`,
        //     {},
        //     {
        //         headers: {
        //             Authorization: 'OAuth ' + TOKEN,
        //         },
        //     },
        // )

        // const getLink = await axios.get(shareResponse.data.href, {
        //     headers: {
        //         Authorization: 'OAuth ' + TOKEN,
        //     },
        // })
        // console.log('Link on disk ', getLink.data.public_url)
    } catch (e) {
        console.log(e)
    }
}

init()
