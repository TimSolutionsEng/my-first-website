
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
  throw new Error('Unexpected Firebase project.')
}

initializeApp({
  credential: cert(serviceAccount),
})

const adminUid = 'YpaiHqWivbQSyhrLdB8Z32cuzWm1'

async function assignSuperAdmin() {
  try {
    const auth = getAuth()

    // Confirm that the account exists.
    const user = await auth.getUser(adminUid)

    // Preserve any existing custom claims.
    await auth.setCustomUserClaims(adminUid, {
      ...user.customClaims,
      role: 'super_admin',
      admin: true,
    })

    console.log('Super Admin role assigned successfully.')
    console.log('Account:', user.email)
    console.log('Role: super_admin')
  } catch (error) {
    console.error('Assignment failed:', error.message)
    process.exitCode = 1
  }
}

assignSuperAdmin()

