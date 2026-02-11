#!/usr/bin/expect -f

set timeout 300
spawn ssh -o StrictHostKeyChecking=no root@31.97.14.19 "cd ~/apps/emitemax-site && git pull origin main && npm run build && pm2 restart emitemax-site"
expect {
    "password:" {
        send "jw+C9qXhxgs+bJwf2)Tq\r"
        exp_continue
    }
    eof
}
