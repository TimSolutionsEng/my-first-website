const { initializeApp, cert } = require('firebase-admin/app')
const { getAuth } = require('firebase-admin/auth')
const path = require('path')
const os = require('os')

const serviceAccount = require(
  path.join(
    os.homedir(),
    'private-firebase-credentials',
    'service-account.json'
  )
)

initializeApp({
  credential: cert(serviceAccount),
})

async function verifyRole() {
  try {
    const user = await getAuth().getUser(
      'YpaiHqWivbQSyhrLdB8Z32cuzWm1'
    )

    console.log('Email:', user.email)
    console.log('Custom claims:', user.customClaims)
  } catch (error) {
    console.error('Verification failed:', error.message)
    process.exitCode = 1
  }
}

verifyRole()
