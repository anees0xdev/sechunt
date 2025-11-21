export const dorks = [
	// Credentials / Secrets / Keys
	'site:{domain} intext:"BEGIN PRIVATE KEY"',
	'site:{domain} intext:"-----BEGIN RSA PRIVATE KEY-----"',
	'site:{domain} intext:"BEGIN EC PRIVATE KEY"',
	'site:{domain} intext:"AWS_SECRET_ACCESS_KEY" OR intext:"AWS_ACCESS_KEY_ID"',
	'site:{domain} intext:"DB_PASSWORD" OR intext:"DATABASE_URL"',
	'site:{domain} intext:"password" inurl:config',
	'site:{domain} intext:"apikey" OR intext:"api_key"',
	'site:{domain} "secret"',
  
	// Environment & Config files
	'site:{domain} inurl:.env',
	'site:{domain} filetype:env',
	'site:{domain} inurl:wp-config.php',
	'site:{domain} inurl:config.php',
	'site:{domain} inurl:settings.php',
	'site:{domain} inurl:application.yml OR inurl:application.properties',
	'site:{domain} inurl:.htpasswd OR inurl:.htaccess',
  
	// Backup / Dump / Archive files
	'site:{domain} filetype:sql',
	'site:{domain} filetype:sql.gz',
	'site:{domain} filetype:bak OR filetype:backup',
	'site:{domain} filetype:zip OR filetype:tar OR filetype:gz',
	'site:{domain} inurl:backup OR inurl:backups',
	'site:{domain} "database dump" OR "dump.sql"',
	'site:{domain} "pg_dump" OR "mysqldump"',
  
	// Private repositories / .git / SVN
	'site:{domain} inurl:.git',
	'site:{domain} inurl:".git/config"',
	'site:{domain} inurl:.git/ OR inurl:.gitignore',
	'site:{domain} inurl:.svn OR inurl:CVS',
	'site:{domain} intitle:"index of" ".git"',
  
	// SSH keys / private keys
	'site:{domain} intext:"id_rsa" OR intext:"id_dsa"',
	'site:{domain} intext:"PRIVATE KEY" filetype:txt',
	'site:{domain} "ssh-rsa" inurl:.ssh',
  
	// Directory listings / indexing
	'site:{domain} "Index of /"',
	'site:{domain} intitle:"index of" (backup | backups | database | sql | db | upload)',
	'site:{domain} "parent directory" "Index of"',
  
	// Admin panels / login pages
	'site:{domain} inurl:admin OR inurl:administrator',
	'site:{domain} inurl:login OR inurl:signin OR inurl:auth',
	'site:{domain} intitle:"Admin" OR intitle:"Login"',
	'site:{domain} inurl:wp-admin OR inurl:wp-login.php',
  
	// Logs / Error messages
	'site:{domain} intext:"Stacktrace" OR intext:"Exception"',
	'site:{domain} inurl:phpinfo.php',
	'site:{domain} intitle:"error" OR intext:"Fatal error"',
	'site:{domain} intext:"Debug mode" OR intext:"dump()"',
  
	// CI/CD / build artifacts
	'site:{domain} inurl:.gitlab-ci.yml OR inurl:.github/workflows',
	'site:{domain} inurl:jenkins OR inurl:circleci OR inurl:travis',
	'site:{domain} filetype:yml OR filetype:yaml inurl:secrets',
  
	// Cloud provider configs / buckets
	'site:{domain} intext:"s3.amazonaws.com" OR intext:"bucket"',
	'site:{domain} intext:"storage.googleapis.com"',
	'site:{domain} inurl:aws OR inurl:s3 OR inurl:azure',
	'site:{domain} "firebase" OR "firebaseapp.com"',
  
	// Common CMS / config exposures
	'site:{domain} inurl:composer.lock',
	'site:{domain} filetype:env OR filetype:json inurl:config',
	'site:{domain} inurl:wp-content/uploads filetype:zip',
  
	// Sensitive file extensions
	'site:{domain} filetype:env',
	'site:{domain} filetype:log',
	'site:{domain} filetype:bak',
	'site:{domain} filetype:zip',
	'site:{domain} filetype:gz',
	'site:{domain} filetype:csv',
	'site:{domain} filetype:env OR filetype:ini OR filetype:cfg',
  
	// Private documentation / internal pages
	'site:{domain} inurl:staging OR inurl:dev OR inurl:test OR inurl:internal',
	'site:{domain} intext:"internal use only" OR intext:"confidential"',
	'site:{domain} inurl:docs OR inurl:documentation',
  
	// Keys, certs, PGP
	'site:{domain} intext:"BEGIN CERTIFICATE" OR intext:"BEGIN PUBLIC KEY"',
	'site:{domain} intext:"BEGIN PGP PUBLIC KEY BLOCK" OR "BEGIN PGP PRIVATE KEY BLOCK"',
  
	// Misc
	'site:{domain} inurl:/.env -github',
	'site:{domain} intitle:"index of" "robots.txt"',
	'site:{domain} cache:',
	'site:{domain} link:{domain}',
	'site:{domain} "sensitive" OR "confidential"',
  ]
  