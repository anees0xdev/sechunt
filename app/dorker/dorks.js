export const dorks = [
  // Credentials / Secrets / Keys
  { category: "Credentials & Secrets", value: 'site:{domain} intext:"BEGIN PRIVATE KEY"' },
  { category: "Credentials & Secrets", value: 'site:{domain} intext:"-----BEGIN RSA PRIVATE KEY-----"' },
  { category: "Credentials & Secrets", value: 'site:{domain} intext:"BEGIN EC PRIVATE KEY"' },
  { category: "Credentials & Secrets", value: 'site:{domain} intext:"AWS_SECRET_ACCESS_KEY" OR intext:"AWS_ACCESS_KEY_ID"' },
  { category: "Credentials & Secrets", value: 'site:{domain} intext:"DB_PASSWORD" OR intext:"DATABASE_URL"' },
  { category: "Credentials & Secrets", value: 'site:{domain} intext:"password" inurl:config' },
  { category: "Credentials & Secrets", value: 'site:{domain} intext:"apikey" OR intext:"api_key"' },
  { category: "Credentials & Secrets", value: 'site:{domain} "secret"' },

  // Environment & Config files
  { category: "Config Files", value: 'site:{domain} inurl:.env' },
  { category: "Config Files", value: 'site:{domain} filetype:env' },
  { category: "Config Files", value: 'site:{domain} inurl:wp-config.php' },
  { category: "Config Files", value: 'site:{domain} inurl:config.php' },
  { category: "Config Files", value: 'site:{domain} inurl:settings.php' },
  { category: "Config Files", value: 'site:{domain} inurl:application.yml OR inurl:application.properties' },
  { category: "Config Files", value: 'site:{domain} inurl:.htpasswd OR inurl:.htaccess' },

  // Backup / Dump / Archive files
  { category: "Backups & Dumps", value: 'site:{domain} filetype:sql' },
  { category: "Backups & Dumps", value: 'site:{domain} filetype:sql.gz' },
  { category: "Backups & Dumps", value: 'site:{domain} filetype:bak OR filetype:backup' },
  { category: "Backups & Dumps", value: 'site:{domain} filetype:zip OR filetype:tar OR filetype:gz' },
  { category: "Backups & Dumps", value: 'site:{domain} inurl:backup OR inurl:backups' },
  { category: "Backups & Dumps", value: 'site:{domain} "database dump" OR "dump.sql"' },
  { category: "Backups & Dumps", value: 'site:{domain} "pg_dump" OR "mysqldump"' },

  // Private repositories / .git / SVN
  { category: "Version Control", value: 'site:{domain} inurl:.git' },
  { category: "Version Control", value: 'site:{domain} inurl:".git/config"' },
  { category: "Version Control", value: 'site:{domain} inurl:.git/ OR inurl:.gitignore' },
  { category: "Version Control", value: 'site:{domain} inurl:.svn OR inurl:CVS' },
  { category: "Version Control", value: 'site:{domain} intitle:"index of" ".git"' },

  // SSH keys / private keys
  { category: "SSH Keys", value: 'site:{domain} intext:"id_rsa" OR intext:"id_dsa"' },
  { category: "SSH Keys", value: 'site:{domain} intext:"PRIVATE KEY" filetype:txt' },
  { category: "SSH Keys", value: 'site:{domain} "ssh-rsa" inurl:.ssh' },

  // Directory listings / indexing
  { category: "Directory Listing", value: 'site:{domain} "Index of /"' },
  { category: "Directory Listing", value: 'site:{domain} intitle:"index of" (backup | backups | database | sql | db | upload)' },
  { category: "Directory Listing", value: 'site:{domain} "parent directory" "Index of"' },

  // Admin panels / login pages
  { category: "Admin Panels", value: 'site:{domain} inurl:admin OR inurl:administrator' },
  { category: "Admin Panels", value: 'site:{domain} inurl:login OR inurl:signin OR inurl:auth' },
  { category: "Admin Panels", value: 'site:{domain} intitle:"Admin" OR intitle:"Login"' },
  { category: "Admin Panels", value: 'site:{domain} inurl:wp-admin OR inurl:wp-login.php' },

  // Logs / Error messages
  { category: "Logs & Errors", value: 'site:{domain} intext:"Stacktrace" OR intext:"Exception"' },
  { category: "Logs & Errors", value: 'site:{domain} inurl:phpinfo.php' },
  { category: "Logs & Errors", value: 'site:{domain} intitle:"error" OR intext:"Fatal error"' },
  { category: "Logs & Errors", value: 'site:{domain} intext:"Debug mode" OR intext:"dump()"' },

  // CI/CD / build artifacts
  { category: "CI/CD", value: 'site:{domain} inurl:.gitlab-ci.yml OR inurl:.github/workflows' },
  { category: "CI/CD", value: 'site:{domain} inurl:jenkins OR inurl:circleci OR inurl:travis' },
  { category: "CI/CD", value: 'site:{domain} filetype:yml OR filetype:yaml inurl:secrets' },

  // Cloud provider configs / buckets
  { category: "Cloud Configs", value: 'site:{domain} intext:"s3.amazonaws.com" OR intext:"bucket"' },
  { category: "Cloud Configs", value: 'site:{domain} intext:"storage.googleapis.com"' },
  { category: "Cloud Configs", value: 'site:{domain} inurl:aws OR inurl:s3 OR inurl:azure' },
  { category: "Cloud Configs", value: 'site:{domain} "firebase" OR "firebaseapp.com"' },

  // Common CMS / config exposures
  { category: "CMS & Frameworks", value: 'site:{domain} inurl:composer.lock' },
  { category: "CMS & Frameworks", value: 'site:{domain} filetype:env OR filetype:json inurl:config' },
  { category: "CMS & Frameworks", value: 'site:{domain} inurl:wp-content/uploads filetype:zip' },

  // Sensitive file extensions
  { category: "Sensitive Extensions", value: 'site:{domain} filetype:env' },
  { category: "Sensitive Extensions", value: 'site:{domain} filetype:log' },
  { category: "Sensitive Extensions", value: 'site:{domain} filetype:bak' },
  { category: "Sensitive Extensions", value: 'site:{domain} filetype:zip' },
  { category: "Sensitive Extensions", value: 'site:{domain} filetype:gz' },
  { category: "Sensitive Extensions", value: 'site:{domain} filetype:csv' },
  { category: "Sensitive Extensions", value: 'site:{domain} filetype:env OR filetype:ini OR filetype:cfg' },

  // Private documentation / internal pages
  { category: "Internal Docs", value: 'site:{domain} inurl:staging OR inurl:dev OR inurl:test OR inurl:internal' },
  { category: "Internal Docs", value: 'site:{domain} intext:"internal use only" OR intext:"confidential"' },
  { category: "Internal Docs", value: 'site:{domain} inurl:docs OR inurl:documentation' },

  // Keys, certs, PGP
  { category: "Keys & Certs", value: 'site:{domain} intext:"BEGIN CERTIFICATE" OR intext:"BEGIN PUBLIC KEY"' },
  { category: "Keys & Certs", value: 'site:{domain} intext:"BEGIN PGP PUBLIC KEY BLOCK" OR "BEGIN PGP PRIVATE KEY BLOCK"' },

  // Misc
  { category: "Misc", value: 'site:{domain} inurl:/.env -github' },
  { category: "Misc", value: 'site:{domain} intitle:"index of" "robots.txt"' },
  { category: "Misc", value: 'site:{domain} cache:' },
  { category: "Misc", value: 'site:{domain} link:{domain}' },
  { category: "Misc", value: 'site:{domain} "sensitive" OR "confidential"' },
];
