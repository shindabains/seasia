pipeline {
    agent any

    environment {
        // 🚀 AWS PRODUCTION SERVER DETAILS
        SERVER = '100.25.175.53'
        DIR    = '/home/ubuntu/e5b2609545c6eft/Production'
        PORT   = '64678'
        
        NOTIFY_EMAIL = 'ssharma3@seasiaconnect.com, ritik@uiuxden.com, seasiaitteam@seasiainfotech.com, mkaur3@seasiainfotech.com'
    }

    stages {
        stage('Notification - Start Build') {
            steps {
                script {
                    try {
                        echo "📨 Sending deployment start email..."
                        mail (
                            to: "${NOTIFY_EMAIL}",
                            subject: "🚀 Started Build: Job '${env.JOB_NAME}' [Build #${env.BUILD_NUMBER}]",
                            body: "Pipeline execution triggered! Compiling local Next.js workspace..."
                        )
                    } catch (Exception e) {
                        echo "⚠️ SMTP Notification skip checked."
                    }
                }
            }
        }

        stage('Build Next.js Application Locally') {
            steps {
                sh '''
                    set -e
                    echo "=========================================="
                    echo "📦 INSTALLING DEPENDENCIES ON JENKINS RUNNER"
                    echo "=========================================="
                    npm install --prefer-offline --no-audit --no-fund

                    echo "=========================================="
                    echo "🔨 COMPILING PRODUCTION NEXT.JS BUILD"
                    echo "=========================================="
                    export NODE_ENV=production
                    export NEXT_PUBLIC_VERCEL_ENV=production
                    export NEXT_DISABLE_ESLINT=true
                    export NEXT_TELEMETRY_DISABLED=1
                    export NEXT_PRIVATE_STANDALONE=true

                    # 🌟 SAFE BUILD PASS ENVIRONMENT VARS
                    export MONGODB_URI="mongodb://127.0.0.1:39369/mock-db"
                    export NEXTAUTH_URL="http://localhost:3000"
                    export NEXTAUTH_SECRET="mock_secret_for_jenkins_build_pass_12345678"
                    export UPLOADS_DIR="/ROOT/uploads"

                    NODE_OPTIONS='--max-old-space-size=8096' npx next build

                    echo "📦 PACKAGING ARTIFACTS INTO COMPRESSED PAYLOAD"
                    tar --exclude='./node_modules' -czf deploy.tar.gz .next public package.json package-lock.json next.config.mjs postcss.config.mjs tsconfig.json jsconfig.json 2>/dev/null || true
                '''
            }
        }

        stage('Secure Deploy to AWS Production Server') {
            steps {
                script {
                    withCredentials([
                        sshUserPrivateKey(credentialsId: 'e5b2609545c6eft', keyFileVariable: 'SSH_KEY', usernameVariable: 'SSH_USER')
                    ]) {
                        sh '''
                            mkdir -p ~/.ssh && chmod 700 ~/.ssh
                            cp $SSH_KEY ~/.ssh/id_rsa && chmod 600 ~/.ssh/id_rsa

                            echo "=========================================="
                            echo "🚀 TRANSFERRING ARTIFACT PAYLOAD TO AWS"
                            echo "=========================================="
                            scp -o StrictHostKeyChecking=no deploy.tar.gz $SSH_USER@$SERVER:/tmp/deploy.tar.gz

                            echo "=========================================="
                            echo "🔄 EXTRACTING & RELOADING APPLICATION ON AWS"
                            echo "=========================================="
                            ssh -o StrictHostKeyChecking=no $SSH_USER@$SERVER "
                                mkdir -p $DIR
                                
                                # 🛡️ FIX PERMISSIONS: Ensure ubuntu user owns the target directory
                                sudo chown -R ubuntu:ubuntu $DIR || true
                                cd $DIR
                                
                                # 🔒 1. AWS production ki actual .env.local file ka safe backup
                                if [ -f .env.local ]; then 
                                    cp .env.local /tmp/.env.local.prod.backup
                                fi
                                
                                # 🛡️ 100% FOLDER SAFE: Extract with overwrite permissions
                                tar -xzf /tmp/deploy.tar.gz --overwrite -C $DIR
                                
                                # 🔒 2. Backup wali actual production .env.local restore karna
                                if [ -f /tmp/.env.local.prod.backup ]; then 
                                    mv /tmp/.env.local.prod.backup $DIR/.env.local
                                    chmod 600 .env.local
                                fi
                                
                                npm install --production --prefer-offline --no-audit --no-fund 2>/dev/null || npm install --force

                                echo '⏹️ Graceful PM2 reload...'
                                pm2 stop sese98713c 2>/dev/null || true
                                pm2 delete sese98713c 2>/dev/null || true

                                cat > ecosystem.config.js << EOF
module.exports = {
  apps: [{
    name: 'sese98713c',
    script: 'node_modules/.bin/next',
    cwd: '$DIR',
    args: 'start',
    instances: 1,
    exec_mode: 'fork',
    env: { NODE_ENV: 'production', PORT: '$PORT' }
  }]
};
EOF
                                pm2 start ecosystem.config.js --update-env
                                pm2 save
                                echo '✅ Application updated successfully!'

                                rm -f /tmp/deploy.tar.gz
                                rm -f Jenkinsfile
                            "
                            rm -f deploy.tar.gz
                        '''
                    }
                }
            }
        }
    }

    post {
        always {
            cleanWs()
        }
        success {
            script {
                try {
                    mail (
                        to: "${NOTIFY_EMAIL}",
                        subject: "✅ Finished: SUCCESS - Job '${env.JOB_NAME}' [Build #${env.BUILD_NUMBER}]",
                        body: "Pipeline successfully built artifacts, deployed to AWS Production directory, and reloaded PM2!\n\nLive URL: https://www.seasiainfotech.com/"
                    )
                } catch (Exception e) {
                    echo "⚠️ Notification mail skipped."
                }
            }
        }
        failure {
            script {
                try {
                    mail (
                        to: "${NOTIFY_EMAIL}",
                        subject: "❌ Finished: FAILURE - Job '${env.JOB_NAME}' [Build #${env.BUILD_NUMBER}]",
                        body: "Pipeline execution failed. Review console logs here: ${env.BUILD_URL}console"
                    )
                } catch (Exception e) {
                    echo "⚠️ Notification failure alert bypassed."
                }
            }
        }
    }
}