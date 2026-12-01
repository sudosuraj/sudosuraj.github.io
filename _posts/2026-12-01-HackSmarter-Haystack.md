---
layout: post
title: "Challenge Lab: Haystack (Medium) - Haystack"
author:  Suraj Sharma (sudosuraj)
date:  2026-12-01
categories:  [writeups]
tags:  [Linux, HackSmarter, OSCP+]
image:
  path: /assets/img/headers/hacksmarter-haystack.png
  alt: hacksmarter-haystack
---

# About
This lab is a hosted version of the OSCP-LK set. OSCP-LK is a set of machines in the style of the PEN 200 labs and exam to help you sharpen your enumeration, creative thinking and exploitation techniques. The machines were designed to be truly "OSCP like" even more than some machines in OSCP like lists.
Because the nature of this lab is OSCP prep, it is not strictly focused on realism... but all the techniques are applicable to real-world pentesting.
There may be unintended kernel exploits. Those aren't the intended path.
Play here: [HackSmarter Haystack](https://www.hacksmarter.org/courses/1574ceb8-4d9a-4177-8b4d-7a398e369552)
# Recon

## Nmap

![alt text](/assets/img/posts/haystack/image-5.png)

```
# Nmap 7.95 scan initiated Tue Dec  1 12:08:24 2026 as: /usr/lib/nmap/nmap --privileged -vvv -p 21,22,80,110,143,993,995 -4 -sCV -oN nmap.txt 10.0.31.196
Warning: Hit PCRE_ERROR_MATCHLIMIT when probing for service http with the regex '^HTTP/1\.1 \d\d\d (?:[^\r\n]*\r\n(?!\r\n))*?.*\r\nServer: Virata-EmWeb/R([\d_]+)\r\nContent-Type: text/html; ?charset=UTF-8\r\nExpires: .*<title>HP (Color |)LaserJet ([\w._ -]+)&nbsp;&nbsp;&nbsp;'
Nmap scan report for 10.0.31.196
Host is up, received echo-reply ttl 62 (0.21s latency).
Scanned at 2026-12-01 12:08:25 IST for 17s

PORT    STATE SERVICE  REASON         VERSION
21/tcp  open  ftp      syn-ack ttl 62 vsftpd 3.0.5
| ftp-anon: Anonymous FTP login allowed (FTP code 230)
| -rw-rw-r--    1 1000     1000        73761 May 24  2026 app.zip
| -rw-r--r--    1 0        0           15562 May 24  2026 backup.sh
| -rwxrw-r--    1 1000     1000       489837 May 24  2026 blog.zip
| -rw-r--r--    1 1000     1000        99219 May 24  2026 joomla.sql
|_-rwxrw-r--    1 1000     1000        12444 May 24  2026 terraform.zip
| ftp-syst:
|   STAT:
| FTP server status:
|      Connected to ::ffff:10.0.0.247
|      Logged in as ftp
|      TYPE: ASCII
|      No session bandwidth limit
|      Session timeout in seconds is 300
|      Control connection is plain text
|      Data connections will be plain text
|      At session startup, client count was 1
|      vsFTPd 3.0.5 - secure, fast, stable
|_End of status
22/tcp  open  ssh      syn-ack ttl 62 OpenSSH 10.2p1 Ubuntu 2ubuntu3.2 (Ubuntu Linux; protocol 2.0)
80/tcp  open  http     syn-ack ttl 62 Apache httpd 2.4.66 ((Ubuntu))
|_http-server-header: Apache/2.4.66 (Ubuntu)
| http-methods:
|_  Supported Methods: GET POST OPTIONS HEAD
|_http-title: In The Haystack
110/tcp open  pop3     syn-ack ttl 62 Dovecot pop3d
|_ssl-date: TLS randomness does not represent time
| ssl-cert: Subject: commonName=lk-linux2
| Subject Alternative Name: DNS:lk-linux2
| Issuer: commonName=lk-linux2
| Public Key type: rsa
| Public Key bits: 2048
| Signature Algorithm: sha256WithRSAEncryption
| Not valid before: 2026-05-24T03:57:58
| Not valid after:  2036-05-21T03:57:58
| MD5:   a641:c928:229f:0a5e:7250:e811:bb3e:884e
| SHA-1: 6b1a:6337:dc42:037c:48b5:1cae:7732:c2d6:3980:e890
| -----BEGIN CERTIFICATE-----
| MIIC+DCCAeCgAwIBAgIUcNcCiiGh9IQIdGEPpEcxn3uiCKcwDQYJKoZIhvcNAQEL
| BQAwFDESMBAGA1UEAwwJbGstbGludXgyMB4XDTI2MDUyNDAzNTc1OFoXDTM2MDUy
| MTAzNTc1OFowFDESMBAGA1UEAwwJbGstbGludXgyMIIBIjANBgkqhkiG9w0BAQEF
| AAOCAQ8AMIIBCgKCAQEA/OFm3KYHQmc6VxorTVWzgA7ed1ZFUtLlQGeeAb2eLQty
| zd6bR3SQ3OyVJ3u+FXfNuFrUvMLTIJQitfnZSOx63Ldx9MHC8hjZx6MkQa+yYsKJ
| 5BzUpuZ6UYwLhx0/ZWs6lD61i/zyHk+RF7+qcCqb3g+ZPU+bBTJ3s4jUgQLY0DFe
| 44jwktw/F2HDK5/iiKVknzVmAWMBWPgUQDsbVdrGqeAa/t+Rgdk3DA5dYdAykSRp
| /3pBYyOzoemkNYhu+CBUDIzAukiD1RkAcJwQM37bFBdW1xWTHp4LLYB1xTrlKcPX
| IjALMSGnO5TgHYJ4lCWpoUsbpl+PbYwZOI/uSzINfQIDAQABo0IwQDAJBgNVHRME
| AjAAMBQGA1UdEQQNMAuCCWxrLWxpbnV4MjAdBgNVHQ4EFgQUsySrB1NVV6twazMG
| xuogd05PvxcwDQYJKoZIhvcNAQELBQADggEBAO7v4DNWiZynWdh84Upobr9+hFH/
| Pcwc0bmMsG8WAW16vVeFPJLmWe7PTdaP4OJ7ylJyLQz61JHwsVlXi9hsa0j1gX+E
| RObeE5ajuYypv4F7mcF21Zi+0XE5cKoF8ZvmBHXtPzWpwLOPSOKCq7rF5fjCPpNp
| QXpLOCXLlZ8jnpY0c8SpYY8k8gCinUgRvbtCRZ9RuYcNd7e17+mnimYYbf3aJ6fZ
| G5JPKoN/XiKe0PN3AIdgpaDEHouyWVt5jNHg3QszSTseEyBiMA1CFcbSTiMPj0j+
| JWk8+1SAWZXFL/lMhKdEcIVa85MFpP5DdTDcY+SGawZMO8YddWIleoYHQ0c=
|_-----END CERTIFICATE-----
|_pop3-capabilities: RESP-CODES SASL STLS UIDL CAPA AUTH-RESP-CODE TOP PIPELINING
143/tcp open  imap     syn-ack ttl 62 Dovecot imapd
|_imap-capabilities: ID OK STARTTLS IDLE more have IMAP4rev1 Pre-login post-login LOGIN-REFERRALS listed ENABLE LOGINDISABLEDA0001 capabilities SASL-IR LITERAL+
|_ssl-date: TLS randomness does not represent time
| ssl-cert: Subject: commonName=lk-linux2
| Subject Alternative Name: DNS:lk-linux2
| Issuer: commonName=lk-linux2
| Public Key type: rsa
| Public Key bits: 2048
| Signature Algorithm: sha256WithRSAEncryption
| Not valid before: 2026-05-24T03:57:58
| Not valid after:  2036-05-21T03:57:58
| MD5:   a641:c928:229f:0a5e:7250:e811:bb3e:884e
| SHA-1: 6b1a:6337:dc42:037c:48b5:1cae:7732:c2d6:3980:e890
| -----BEGIN CERTIFICATE-----
| MIIC+DCCAeCgAwIBAgIUcNcCiiGh9IQIdGEPpEcxn3uiCKcwDQYJKoZIhvcNAQEL
| BQAwFDESMBAGA1UEAwwJbGstbGludXgyMB4XDTI2MDUyNDAzNTc1OFoXDTM2MDUy
| MTAzNTc1OFowFDESMBAGA1UEAwwJbGstbGludXgyMIIBIjANBgkqhkiG9w0BAQEF
| AAOCAQ8AMIIBCgKCAQEA/OFm3KYHQmc6VxorTVWzgA7ed1ZFUtLlQGeeAb2eLQty
| zd6bR3SQ3OyVJ3u+FXfNuFrUvMLTIJQitfnZSOx63Ldx9MHC8hjZx6MkQa+yYsKJ
| 5BzUpuZ6UYwLhx0/ZWs6lD61i/zyHk+RF7+qcCqb3g+ZPU+bBTJ3s4jUgQLY0DFe
| 44jwktw/F2HDK5/iiKVknzVmAWMBWPgUQDsbVdrGqeAa/t+Rgdk3DA5dYdAykSRp
| /3pBYyOzoemkNYhu+CBUDIzAukiD1RkAcJwQM37bFBdW1xWTHp4LLYB1xTrlKcPX
| IjALMSGnO5TgHYJ4lCWpoUsbpl+PbYwZOI/uSzINfQIDAQABo0IwQDAJBgNVHRME
| AjAAMBQGA1UdEQQNMAuCCWxrLWxpbnV4MjAdBgNVHQ4EFgQUsySrB1NVV6twazMG
| xuogd05PvxcwDQYJKoZIhvcNAQELBQADggEBAO7v4DNWiZynWdh84Upobr9+hFH/
| Pcwc0bmMsG8WAW16vVeFPJLmWe7PTdaP4OJ7ylJyLQz61JHwsVlXi9hsa0j1gX+E
| RObeE5ajuYypv4F7mcF21Zi+0XE5cKoF8ZvmBHXtPzWpwLOPSOKCq7rF5fjCPpNp
| QXpLOCXLlZ8jnpY0c8SpYY8k8gCinUgRvbtCRZ9RuYcNd7e17+mnimYYbf3aJ6fZ
| G5JPKoN/XiKe0PN3AIdgpaDEHouyWVt5jNHg3QszSTseEyBiMA1CFcbSTiMPj0j+
| JWk8+1SAWZXFL/lMhKdEcIVa85MFpP5DdTDcY+SGawZMO8YddWIleoYHQ0c=
|_-----END CERTIFICATE-----
993/tcp open  ssl/imap syn-ack ttl 62 Dovecot imapd
| ssl-cert: Subject: commonName=lk-linux2
| Subject Alternative Name: DNS:lk-linux2
| Issuer: commonName=lk-linux2
| Public Key type: rsa
| Public Key bits: 2048
| Signature Algorithm: sha256WithRSAEncryption
| Not valid before: 2026-05-24T03:57:58
| Not valid after:  2036-05-21T03:57:58
| MD5:   a641:c928:229f:0a5e:7250:e811:bb3e:884e
| SHA-1: 6b1a:6337:dc42:037c:48b5:1cae:7732:c2d6:3980:e890
| -----BEGIN CERTIFICATE-----
| MIIC+DCCAeCgAwIBAgIUcNcCiiGh9IQIdGEPpEcxn3uiCKcwDQYJKoZIhvcNAQEL
| BQAwFDESMBAGA1UEAwwJbGstbGludXgyMB4XDTI2MDUyNDAzNTc1OFoXDTM2MDUy
| MTAzNTc1OFowFDESMBAGA1UEAwwJbGstbGludXgyMIIBIjANBgkqhkiG9w0BAQEF
| AAOCAQ8AMIIBCgKCAQEA/OFm3KYHQmc6VxorTVWzgA7ed1ZFUtLlQGeeAb2eLQty
| zd6bR3SQ3OyVJ3u+FXfNuFrUvMLTIJQitfnZSOx63Ldx9MHC8hjZx6MkQa+yYsKJ
| 5BzUpuZ6UYwLhx0/ZWs6lD61i/zyHk+RF7+qcCqb3g+ZPU+bBTJ3s4jUgQLY0DFe
| 44jwktw/F2HDK5/iiKVknzVmAWMBWPgUQDsbVdrGqeAa/t+Rgdk3DA5dYdAykSRp
| /3pBYyOzoemkNYhu+CBUDIzAukiD1RkAcJwQM37bFBdW1xWTHp4LLYB1xTrlKcPX
| IjALMSGnO5TgHYJ4lCWpoUsbpl+PbYwZOI/uSzINfQIDAQABo0IwQDAJBgNVHRME
| AjAAMBQGA1UdEQQNMAuCCWxrLWxpbnV4MjAdBgNVHQ4EFgQUsySrB1NVV6twazMG
| xuogd05PvxcwDQYJKoZIhvcNAQELBQADggEBAO7v4DNWiZynWdh84Upobr9+hFH/
| Pcwc0bmMsG8WAW16vVeFPJLmWe7PTdaP4OJ7ylJyLQz61JHwsVlXi9hsa0j1gX+E
| RObeE5ajuYypv4F7mcF21Zi+0XE5cKoF8ZvmBHXtPzWpwLOPSOKCq7rF5fjCPpNp
| QXpLOCXLlZ8jnpY0c8SpYY8k8gCinUgRvbtCRZ9RuYcNd7e17+mnimYYbf3aJ6fZ
| G5JPKoN/XiKe0PN3AIdgpaDEHouyWVt5jNHg3QszSTseEyBiMA1CFcbSTiMPj0j+
| JWk8+1SAWZXFL/lMhKdEcIVa85MFpP5DdTDcY+SGawZMO8YddWIleoYHQ0c=
|_-----END CERTIFICATE-----
|_imap-capabilities: ID OK IDLE more have IMAP4rev1 Pre-login post-login LITERAL+ listed ENABLE LOGIN-REFERRALS capabilities SASL-IR AUTH=PLAINA0001
|_ssl-date: TLS randomness does not represent time
995/tcp open  ssl/pop3 syn-ack ttl 62 Dovecot pop3d
|_ssl-date: TLS randomness does not represent time
|_pop3-capabilities: RESP-CODES SASL(PLAIN) USER UIDL CAPA AUTH-RESP-CODE TOP PIPELINING
| ssl-cert: Subject: commonName=lk-linux2
| Subject Alternative Name: DNS:lk-linux2
| Issuer: commonName=lk-linux2
| Public Key type: rsa
| Public Key bits: 2048
| Signature Algorithm: sha256WithRSAEncryption
| Not valid before: 2026-05-24T03:57:58
| Not valid after:  2036-05-21T03:57:58
| MD5:   a641:c928:229f:0a5e:7250:e811:bb3e:884e
| SHA-1: 6b1a:6337:dc42:037c:48b5:1cae:7732:c2d6:3980:e890
| -----BEGIN CERTIFICATE-----
| MIIC+DCCAeCgAwIBAgIUcNcCiiGh9IQIdGEPpEcxn3uiCKcwDQYJKoZIhvcNAQEL
| BQAwFDESMBAGA1UEAwwJbGstbGludXgyMB4XDTI2MDUyNDAzNTc1OFoXDTM2MDUy
| MTAzNTc1OFowFDESMBAGA1UEAwwJbGstbGludXgyMIIBIjANBgkqhkiG9w0BAQEF
| AAOCAQ8AMIIBCgKCAQEA/OFm3KYHQmc6VxorTVWzgA7ed1ZFUtLlQGeeAb2eLQty
| zd6bR3SQ3OyVJ3u+FXfNuFrUvMLTIJQitfnZSOx63Ldx9MHC8hjZx6MkQa+yYsKJ
| 5BzUpuZ6UYwLhx0/ZWs6lD61i/zyHk+RF7+qcCqb3g+ZPU+bBTJ3s4jUgQLY0DFe
| 44jwktw/F2HDK5/iiKVknzVmAWMBWPgUQDsbVdrGqeAa/t+Rgdk3DA5dYdAykSRp
| /3pBYyOzoemkNYhu+CBUDIzAukiD1RkAcJwQM37bFBdW1xWTHp4LLYB1xTrlKcPX
| IjALMSGnO5TgHYJ4lCWpoUsbpl+PbYwZOI/uSzINfQIDAQABo0IwQDAJBgNVHRME
| AjAAMBQGA1UdEQQNMAuCCWxrLWxpbnV4MjAdBgNVHQ4EFgQUsySrB1NVV6twazMG
| xuogd05PvxcwDQYJKoZIhvcNAQELBQADggEBAO7v4DNWiZynWdh84Upobr9+hFH/
| Pcwc0bmMsG8WAW16vVeFPJLmWe7PTdaP4OJ7ylJyLQz61JHwsVlXi9hsa0j1gX+E
| RObeE5ajuYypv4F7mcF21Zi+0XE5cKoF8ZvmBHXtPzWpwLOPSOKCq7rF5fjCPpNp
| QXpLOCXLlZ8jnpY0c8SpYY8k8gCinUgRvbtCRZ9RuYcNd7e17+mnimYYbf3aJ6fZ
| G5JPKoN/XiKe0PN3AIdgpaDEHouyWVt5jNHg3QszSTseEyBiMA1CFcbSTiMPj0j+
| JWk8+1SAWZXFL/lMhKdEcIVa85MFpP5DdTDcY+SGawZMO8YddWIleoYHQ0c=
|_-----END CERTIFICATE-----
Service Info: OSs: Unix, Linux; CPE: cpe:/o:linux:linux_kernel

Read data files from: /usr/share/nmap
Service detection performed. Please report any incorrect results at https://nmap.org/submit/ .
# Nmap done at Tue Dec  1 12:08:42 2026 -- 1 IP address (1 host up) scanned in 18.13 seconds
```
Here is list of open ports:


| Port | Service | Version/Info |
| -------- | -------- | -------- |
| 21  | FTP  | vsftpd 3.0.5  |
| 22 | SSH  | OpenSSH 10.2p1 Ubuntu 2ubuntu3.2  |
| 80 | HTTP | Apache httpd 2.4.66 |
| 143, 993 | IMAP, IMPAP/SSL | Dovecot impad |
| 110,995  | POP3, POP3/SSL | Dovecot pop3d |


### FTP
1. Anonoymous login allowed:
```
ftp 10.0.31.196
Connected to 10.0.31.196.
220 (vsFTPd 3.0.5)
Name (10.0.31.196:kali): anonymous
331 Please specify the password.
Password:
230 Login successful.
Remote system type is UNIX.
Using binary mode to transfer files.
ftp> ls
229 Entering Extended Passive Mode (|||32227|)
150 Here comes the directory listing.
-rw-rw-r--    1 1000     1000        73761 May 24  2026 app.zip
-rw-r--r--    1 0        0           15562 May 24  2026 backup.sh
-rwxrw-r--    1 1000     1000       489837 May 24  2026 blog.zip
-rw-r--r--    1 1000     1000        99219 May 24  2026 joomla.sql
-rwxrw-r--    1 1000     1000        12444 May 24  2026 terraform.zip
226 Directory send OK.
ftp>
```


```
 file app.zip
app.zip: Zip archive data, at least v5.1 to extract, compression method=AES Encrypted
```

```
 zip2john app.zip > hash
```


![alt text](/assets/img/posts/haystack/image-6.png)

![alt text](/assets/img/posts/haystack/image-7.png)

```
# Environment variables required to connect the app with your Neo4j database
NEO4J_URI=10.0.0.1
NEO4J_USER=
NEO4J_PASSWORD=
```

![alt text](/assets/img/posts/haystack/image-8.png)

As we can see, the .gitignore is added after initial commit.

![alt text](/assets/img/posts/haystack/image-9.png)

![alt text](/assets/img/posts/haystack/image-10.png)

```
cat .env.local
# Environment variables required to connect the app with your Neo4j database
NEO4J_URI=10.0.0.1
NEO4J_USER=justin
NEO4J_PASSWORD=[redacted]
```
# Exploit
