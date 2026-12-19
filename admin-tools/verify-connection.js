
const { initializeApp, cert } = require('firebase-admin/app')
const { getAuth } = require('firebase-admin/auth')
const path = require('path')
const os = require('os')

const serviceAccountPath = path.join(
  os.homedir(),
  'private-firebase-credentials',
  'service-account.json'
)

const serviceAccount = require(serviceAccountPath)

if (serviceAccount.project_id !== 'divine-harvesters-church') {
  throw new Error('The credentials belong to an unexpected Firebase project.')
}

initializeApp({
  credential: cert(serviceAccount),
})

async function verifyConnection() {
  try {
    await getAuth().listUsers(1)

    console.log('Firebase Admin SDK connection successful!')
    console.log('Project: divine-harvesters-church')
    console.log('Authentication service: accessible')
  } catch (error) {
    console.error('Connection verification failed:', error.message)
    process.exitCode = 1
  }
}

verifyConnection()
