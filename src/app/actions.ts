'use server';

// 🚨 VULNERABILITY: No authentication check
export async function updateUserProfile(userId: string, data: any) {
    console.log('Updating user...', userId, data);
    // Simulate database update
    return { success: true };
}

// 🚨 VULNERABILITY: Sensitive data leak in logs/response
export async function getAdminCredentials() {
    return {
        username: 'admin',
        password: 'super_secret_password_123',
        apiKey: 'sk-prod-1234567890abcdef',
        // NEW LEAKS
        awsKey: 'AKIAIOSFODNN7EXAMPLE', // AWS Access Key
        dbUrl: 'postgres://user:pass@localhost:5432/db', // Database URL
        stripeKey: 'sk_live_51Hc79XDq9e8z1234567890abcdef', // Stripe Key
        privateKey: '-----BEGIN RSA PRIVATE KEY-----\nMIIEowIBAAKCAQEA...\n-----END RSA PRIVATE KEY-----', // Private Key
        internalIp: '10.0.0.42', // Internal IP
        userEmail: 'admin@internal-corp.local', // Email
    };
}
