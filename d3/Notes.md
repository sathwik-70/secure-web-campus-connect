Internet -- A network of number of devices connected together through various mediums.

www- a system of interlinked documents

http (80/443 -- port)
req -- GET/PUT/POST/DELETE
res -- HTML/JSON/CSS/ FILES


URL  ---- protocol/subdomain/domain name  / path     / query string
   ----   Https://    www.   google.com   /search   ?q=react


// url enbtered - dns resolution - 


web protocols 
- http
-https - with tls certificate
- tcp/ip 
- DNS - Translates human readable domains to ip addresses (COMMUNICATION PROTOCOL)
- FTP - used to transfer files between client and server
- websocket - a realtime protocol 
             - communications protocol that provides two-way, full-duplex messaging over a single, long-lived TCP connection



HTTp
GET - fetch data
POST - send new data
PUT - replace existing data
PATCH - partial  update   // general use to update passwords
DELETE - Remove data


status codes
1xx - informational
2xx - success
3xx - redirection
4xx - client error
5xx - Server Error



web rendering strategies
- CSR - client side rerndering  --  js runs in the browser and builds the page dynamically.
- SSR - Server side rendering   -- Server generates full HTML for every request.
- SSG - Static site generation -- Pages built at build time, server, as static HTML files.
- ISR - Incremental static regen -- Regenerates static pages on demand or on a schedule.



CSR
- Browser requests URL
- JS Bundle downloaded
- React Mounts & Renders
- API calls Made
- UI Rendered


SSR
-


validation attributes
-required
-minlength -- chars
-maxlength -- chars
-minmax --range/number
-type -- format