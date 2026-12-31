// AWS and cloud: AWS services, Docker, CI/CD and putting an app online. Checked in December 2026.
// No prices here: they change. The answers say how to look them up.
const AWS = 'https://docs.aws.amazon.com/', DOCKER = 'https://docs.docker.com/';

// ---------- shared parts of the live pictures ----------
const BASE = `
:host{--l:var(--live-line)}
*,::before,::after{box-sizing:border-box}
.s{container:stage/inline-size;width:100%;font-weight:500;font-size:14px;line-height:1.3;text-align:left}
.s p{margin:0}.s b{font-weight:700}
.two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.p{border:2px solid var(--l);border-radius:10px;padding:9px 10px;min-width:0}
.p>b:first-child{display:block;margin-bottom:6px}
.t{border:2px solid var(--l);border-radius:7px;padding:5px 6px;text-align:center;min-width:0;overflow-wrap:anywhere}
.ok{border-color:var(--good);background:var(--good-wash)}
.no{border-color:var(--bad);background:var(--bad-wash)}
.nw{border-color:var(--now);background:var(--now-wash)}
.wt{border-color:var(--wait);background:var(--wait-wash)}
.s [class*=k]{transition:opacity .25s}
@container stage (max-width:460px){.two{gap:8px}.p{padding:7px}}
`;
// k1, k2 ... are the parts of a picture. In step i the later parts are faint.
const upTo = (i, n) => i >= n ? '' : Array.from({ length: n - i }, (_, k) => '.k' + (i + 1 + k)).join() + '{opacity:.13}';
const live = (html, css, list) => ({ kind: 'live', html: `<div class="s">${html}</div>`, css: BASE + css, options: list.map(([name, say, own = ''], i) => ({ name, css: upTo(i + 1, list.length) + own, say })) });

// Users on five days, in percent of the picture. The own servers are bought once, for 60
const DAYS = [['M', 25], ['T', 35], ['W', 92], ['T', 40], ['F', 20]];
const days = own => `<div class="ch">${DAYS.map(([d, u]) => `<div class="c"><div class="in"><i class="cap" style="height:${own ? 60 : u + 6}%"></i><i class="u" style="height:${own ? Math.min(u, 60) : u}%"></i>${own && u > 60 ? `<i class="over" style="height:${u - 60}%"></i>` : ''}</div><span>${d}</span></div>`).join('')}</div>`;

// Who does the work? One row for each layer
const LAYERS = [['Your data', 1, 1, 1], ['App code', 1, 1, 0], ['Language', 1, 0, 0], ['System', 1, 0, 0], ['Hardware', 0, 0, 0]];
const layers = `<div class="g"><span></span>${[['IaaS', 'EC2'], ['PaaS', 'Beanstalk'], ['SaaS', 'web mail']].map(([n, e], c) => `<div class="hd k${c + 1}"><b>${n}</b><br>${e}</div>`).join('')}${LAYERS.map(([n, ...w]) => `<span class="ly">${n}</span>` + w.map((y, c) => `<div class="t k${c + 1} ${y ? 'nw' : 'ok'}">${y ? 'You' : 'Vendor'}</div>`).join('')).join('')}</div>`;

// High availability: two zones under one load balancer. `a` is the zone that fails
const ZONES = `<div class="lb t nw">Load balancer</div><div class="two"><div class="p za"><b>Zone a</b><div class="t ap"><span class="up">App works</span><span class="dn">App is down</span></div><div class="t db"><span class="up">Main database</span><span class="dn">Database is down</span></div></div><div class="p zb k2"><b>Zone b</b><div class="t ap ok">App works</div><div class="t db"><span class="up">Standby database</span><span class="dn">Now the main database</span></div></div></div><p class="us">Users: <span class="up">get answers</span><span class="dn one">see an error</span><span class="dn both">still get answers</span></p>`;
const FAIL = '.up{display:none}.dn{display:inline}.za,.za .t{border-color:var(--bad);background:var(--bad-wash)}';

// The RAG app: one row of boxes for each way through the system
const way = (k, name, list) => `<div class="w k${k}"><b>${name}</b><div class="ch">${list.map(([t, small]) => `<div class="t"><b>${t}</b><br>${small}</div>`).join('<i>→</i>')}</div></div>`;

module.exports = [
  // ---------- 1 basic ----------
  {
    id: 'aws-what-cloud', level: 1,
    q: 'What is cloud computing, and why do companies use it?',
    a: 'Cloud computing means that I rent computers, storage and databases over the internet and pay for what I use. I do not buy servers. I can start in minutes, take more when many users come, and give it back when they leave. AWS is one provider; Azure and Google Cloud are others.',
    pic: live(`<div class="two"><div class="p k1"><b>You buy servers</b>${days(1)}<p class="k2 cr">Too small on Wednesday, too big on the other days.</p></div><div class="p k3"><b>You rent in the cloud</b>${days(0)}<p class="k3 cg">Grows and shrinks. You pay for what you use.</p></div></div><p class="key"><i class="u"></i> users <i class="cap"></i> servers you pay for <i class="over"></i> no room</p>`,
      `.ch{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;margin-bottom:7px}.c{text-align:center}.in{position:relative;height:112px;border-bottom:2px solid var(--l)}i{display:block}.in i{position:absolute;left:0;right:0;bottom:0}.cap{border:2px dashed var(--live-ink);border-radius:4px 4px 0 0}.u{background:var(--now);border-radius:3px 3px 0 0}.in .over{bottom:60%;background:var(--bad)}.cr{color:var(--bad);font-weight:700}.cg{color:var(--good);font-weight:700}.key{margin-top:9px!important;display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px}.key i{width:16px;height:14px}.key .over{background:var(--bad)}`,
      [
        ['Buy', 'You buy servers one time. Their size cannot change quickly.'],
        ['A busy day', 'Wednesday: too many users. Other days: you paid for nothing.'],
        ['Rent', 'Cloud: more servers on Wednesday, fewer on Friday. Pay for what you use.'],
      ]),
    trap: 'Do not say "the cloud is always cheaper". A server that you forget still costs money every hour.',
    points: [['Rent over the internet, do not buy', 'rent|over the internet|on.?demand|do(es)? not (buy|own)|instead of (buying|owning)|someone else|without buying|provider|remote'], ['Pay for what you use', 'pay|\\bcosts? only|billed|usage.?based|no upfront'], ['Grow and shrink fast', 'more when|scal|elastic|grow|shrink|in minutes|quick|flexib|up (and|or) down']],
    src: 'https://aws.amazon.com/what-is-cloud-computing/',
  },
  {
    id: 'aws-iaas-paas-saas', level: 1,
    q: 'What is the difference between IaaS, PaaS and SaaS?',
    a: 'It is about how much I look after myself. With IaaS, such as EC2, I rent a computer and manage the system and my app. With PaaS, such as Elastic Beanstalk, I bring only my code. With SaaS, such as web mail, I only use a finished app.',
    pic: live(layers,
      `.g{display:grid;grid-template-columns:minmax(66px,1fr) repeat(3,minmax(0,1.25fr));gap:6px 7px;align-items:center;max-width:560px;margin:auto}.hd{text-align:center}.ly{font-weight:700}`,
      [
        ['IaaS', 'You get a computer. The system and all above it are your work.'],
        ['PaaS', 'You bring the code. The vendor runs it.'],
        ['SaaS', 'You only use the app. From left to right: less work, less control.'],
      ]),
    trap: 'Lambda and Fargate do not fit exactly in one of the three groups. Many people call them "serverless": you bring code or a container, and you see no server.',
    points: [['IaaS: you rent the computer', 'iaas.{0,60}(rent|server|computer|machine|\\bvms?\\b|ec2|hardware|infrastructure|network|raw)|infrastructure as a service'], ['PaaS: you bring only the code', 'paas.{0,80}(code|deploy|\\bapps?\\b|application|platform)|platform as a service'], ['SaaS: you use a finished app', 'saas.{0,80}(\\buse|finished|ready|software|end.?user|gmail|mail|complete)|software as a service']],
    src: 'https://aws.amazon.com/types-of-cloud-computing/',
  },
  {
    id: 'aws-region-az', level: 1,
    q: 'What is a Region, and what is an Availability Zone?',
    a: 'A Region is a place in the world, such as Mumbai. Each Region has at least three Availability Zones. A zone is one or more data centers with their own power and network. I choose a Region near my users, and I run my app in two zones, so one zone can fail.',
    pic: { kind: 'nest', tree: 'Region: Mumbai(Zone a(App copy 1,Database),Zone b(App copy 2,Standby database),Zone c)', steps: [
      { now: ['Region: Mumbai'], say: 'A Region is a place in the world. Choose one near your users.' },
      { now: ['Zone a', 'Zone b', 'Zone c'], tag: { 'Zone a': 'own power, own network' }, say: 'Inside: three or more zones. Each is one or more data centers.' },
      { good: ['App copy 1', 'App copy 2', 'Database', 'Standby database'], say: 'You put a copy of the app in two zones.' },
      { bad: ['Zone a'], off: ['App copy 1', 'Database'], good: ['Zone b', 'App copy 2', 'Standby database'], tag: { 'Zone a': 'no power', 'Zone b': 'takes over' }, say: 'One zone fails. The other zone still answers.' },
      { now: ['Region: Mumbai'], good: ['Zone a', 'Zone b', 'Zone c', 'App copy 1', 'App copy 2', 'Database', 'Standby database'], tag: { 'Region: Mumbai': 'near your users', 'Zone a': 'separate data center', 'Zone b': 'separate data center' }, say: 'Region: the place. Zone: a separate data center in this place.' },
    ] },
    trap: 'A Region is not chosen only by distance. Also check the law about the data, the price, and if the service you need exists there.',
    points: [['Region: a place in the world', 'region.{0,60}(place|area|location|geograph|city|country|part of the world|mumbai|separate)'], ['Zone: separate data centers in it', 'data ?cent|own power|isolated|separate (building|power|location)'], ['Use two zones, so one can fail', '(two|2|several|multiple|many|more than one|different|across|other|another).{0,14}(zones?|azs?|availability)|zone.{0,30}(fail|down|goes)|high(ly)? availab|multi.?az']],
    src: AWS + 'global-infrastructure/latest/regions/aws-availability-zones.html',
  },
  {
    id: 'aws-ec2', level: 1,
    q: 'What is EC2? What do you choose when you start an instance?',
    a: 'EC2 is a virtual server that I rent. I choose an image, called AMI, with the operating system, an instance type for CPU and memory, a disk, a security group as firewall, and an IAM role. After that the server is mine: I install the updates and I stop it when nobody needs it.',
    pic: { kind: 'tree', tree: 'EC2 instance(AMI,Instance type,EBS disk,Security group,IAM role)', steps: [
      { now: ['EC2 instance'], tag: { 'EC2 instance': 'a rented computer' }, say: 'An instance is a virtual server in the cloud.' },
      { now: ['AMI', 'Instance type'], tag: { AMI: 'the system: Linux', 'Instance type': 'CPU and memory' }, say: 'What runs on it, and how strong is it?' },
      { now: ['EBS disk'], tag: { AMI: 'the system: Linux', 'Instance type': 'CPU and memory', 'EBS disk': 'files stay on stop' }, say: 'The disk keeps the files, also when the server is stopped.' },
      { good: ['EC2 instance', 'AMI', 'Instance type', 'EBS disk', 'Security group', 'IAM role'], tag: { 'EC2 instance': 'a rented computer', AMI: 'the system: Linux', 'Instance type': 'CPU and memory', 'EBS disk': 'files stay on stop', 'Security group': 'firewall: who comes in', 'IAM role': 'what it may do' }, say: 'Five choices make a server. The updates are your work.' },
    ] },
    code: `# stop: no more payment for the server, but the disk still costs
aws ec2 stop-instances --instance-ids "$ID"

# start again: the public IPv4 address is a new one
aws ec2 start-instances --instance-ids "$ID"

# terminate: gone for ever
aws ec2 terminate-instances --instance-ids "$ID"`, lang: 'bash',
    trap: 'Stop and terminate are different. A stopped server can start again. A terminated one is deleted, usually with its root disk.',
    points: [['A virtual server that you rent', 'virtual (server|machine|computer)|\\bvms?\\b|server|rent(ed)? (a )?computer'], ['Image and size: AMI, instance type', '\\bami\\b|image|instance type|cpu|operating system|\\bram\\b|memory'], ['Security group: the firewall', 'security group|firewall|\\bports?\\b'], ['You do the updates yourself', 'updat|patch|manage|maintain|look after|responsib|install']],
    src: AWS + 'AWSEC2/latest/UserGuide/concepts.html',
  },
  {
    id: 'aws-s3', level: 1,
    q: 'What is S3, and what do you use it for?',
    a: 'S3 is storage for files. A file is called an object. It lives in a bucket and has a key, which is its full name. I use it for images, uploads, backups and the files of a website. I can store as many files as I want, and a new bucket is private.',
    pic: { kind: 'lanes', lanes: ['Your app', 'Bucket: my-shop'], code: 's3 = boto3.client("s3")\n\ns3.upload_file("a.jpg", "my-shop", "img/a.jpg")\n\nobj = s3.get_object(\n    Bucket="my-shop", Key="img/a.jpg")', steps: [
      { line: 1, put: [['a.jpg'], ['bucket: private']], say: 'A bucket is a place for files. A new bucket is private.' },
      { line: 3, put: [[], ['bucket: private', 'key: img/a.jpg']], say: 'You upload a file. Now it is an object with a key.' },
      { line: [5, 6], put: [['+bytes of a.jpg'], ['bucket: private', 'key: img/a.jpg']], say: 'With bucket and key you get the file back.' },
      { line: [3, 5, 6], put: [['+upload, download'], ['+bucket: private', '+key: img/a.jpg', '+key: backup/db.sql', '+key: site/index.html']], say: 'Bucket + key = one file. For images, backups, websites.' },
    ] },
    code: `import boto3

s3 = boto3.client("s3")
s3.upload_file("a.jpg", "my-shop", "img/a.jpg")

page = s3.list_objects_v2(Bucket="my-shop", Prefix="img/")
for obj in page.get("Contents", []):
    print(obj["Key"], obj["Size"])`, lang: 'python',
    trap: 'S3 is not a disk and has no real folders. "img/a.jpg" is one long name. To change one line, you upload the whole file again.',
    points: [['Storage for files (objects)', 'object|files?\\b|storage'], ['A bucket, and a key for each file', 'bucket|\\bkeys?\\b'], ['For images, backups, websites', 'image|photo|upload|backup|website|static|video|document|\\blogs?\\b|assets'], ['Private at the start', 'private|not public|block public|permission|iam']],
    src: AWS + 'AmazonS3/latest/userguide/Welcome.html',
  },
  {
    id: 'aws-iam', level: 1,
    q: 'What is IAM? How does AWS decide if a request is allowed?',
    a: 'IAM decides who may do what in AWS. Users and roles get policies: JSON with an effect, actions and resources. At the start everything is forbidden. An Allow opens it, and an explicit Deny always wins. I give only the rights that are needed. That is called least privilege.',
    pic: { kind: 'choose', asks: [['Does a policy say Deny?', 'yes', 'Forbidden', 'Deny always wins'], ['Does a policy say Allow?', 'yes', 'Allowed', 'only this action, this resource']], last: ['Forbidden', 'nobody said Allow'], steps: [
      { way: [], say: 'A role asks: may I read this file in S3?' },
      { way: ['yes'], tone: 'bad', say: 'One Deny is enough. The answer is no.' },
      { way: ['no', 'yes'], tone: 'good', say: 'No Deny, and one Allow fits: yes.' },
      { way: ['no', 'no'], tone: 'bad', say: 'No rule fits: forbidden. That is the start for everybody.' },
      { way: 'all', tone: 'good', say: 'Deny wins. Then Allow. Without a rule: no.' },
    ] },
    code: `{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": ["s3:GetObject"],
    "Resource": "arn:aws:s3:::my-shop/img/*"
  }]
}`, lang: 'json',
    trap: 'Do not write "Action": "*" because it is easy. And never work with the root user: protect it with MFA and leave it alone.',
    points: [['Who may do what', 'who (can|may|is allowed|has)|access|permission|\\brights?\\b|authoriz|what .{0,12}(can|may) do'], ['Policies for users and roles', 'polic|\\broles?\\b'], ['No by default, Deny wins', 'deny|denied|forbidden|by default|not allowed'], ['Least privilege', 'least|only the (rights|permissions|access)|minimum|minimal|as few|only what|nothing more']],
    src: AWS + 'IAM/latest/UserGuide/reference_policies_evaluation-logic.html',
  },
  {
    id: 'aws-shared-responsibility', level: 1,
    q: 'What is the shared responsibility model?',
    a: 'AWS protects the cloud itself: buildings, hardware and the network. I protect what I put in it: my data, my code, and who has access. How much I do depends on the service. On EC2 I also update the operating system. With RDS or Lambda, AWS does that.',
    pic: { kind: 'compare', heads: ['EC2', 'RDS', 'Lambda'], rows: [
      ['Buildings, hardware', 'AWS', 'AWS', 'AWS'],
      ['System updates', 'you', 'AWS', 'AWS'],
      ['Your code, its packages', 'you', 'you', 'you'],
      ['Who has access', 'you', 'you', 'you'],
      ['Your data', 'you', 'you', 'you'],
    ], say: ['AWS always looks after the building and the machines.', 'This row changes. Managed services take this work from you.', 'A hole in your code is always your problem.', 'Open buckets and too many rights: your mistake, not a mistake of AWS.', 'AWS: security of the cloud. You: security in the cloud.'] },
    trap: 'With RDS, AWS makes the updates, but you choose the time for them and you decide who can reach the database.',
    points: [['AWS: hardware, buildings, network', 'hardware|building|physical|data ?cent|infrastructure|of the cloud|the cloud itself'], ['You: data, code, access', 'my data|your data|the data|\\bcode\\b|access|in the cloud|iam|configur|customer'], ['It depends on the service', 'depend|ec2|operating system|managed|patch|updat|\\brds\\b|lambda']],
    src: 'https://aws.amazon.com/compliance/shared-responsibility-model/',
  },
  {
    id: 'aws-pricing', level: 1,
    q: 'How do you pay for AWS? What are On-Demand, Savings Plans and Spot?',
    a: 'I pay for what I use: computing time, storage, and data that goes out to the internet. On-Demand has no contract. A Savings Plan is cheaper, because I promise to use an amount for one or three years. Spot is unused capacity at a low price, but AWS can take it back.',
    pic: { kind: 'choose', asks: [['Can AWS stop the job at any time?', 'yes', 'Spot', 'very cheap, can be taken back'], ['Does it run for a year or more?', 'yes', 'Savings Plan', 'promise 1 or 3 years, pay less']], last: ['On-Demand', 'no contract, normal price'], steps: [
      { way: [], say: 'The same server has different prices. Ask two questions.' },
      { way: ['yes'], tone: 'good', say: 'A job that can start again, such as tests: Spot.' },
      { way: ['no', 'yes'], tone: 'good', say: 'The main server that runs all year: Savings Plan.' },
      { way: ['no', 'no'], tone: 'good', say: 'A new project, nobody knows its future: On-Demand.' },
      { way: 'all', tone: 'good', say: 'Can stop: Spot. Long and steady: Savings Plan. Else: On-Demand.' },
    ] },
    trap: 'Never say a price from memory: it depends on the Region and changes. Say that you use the AWS Pricing Calculator, and that you set a budget with an alarm first.',
    points: [['Pay for what you use', 'pay|usage|what i use|per (hour|second|request)'], ['On-Demand: no contract', 'on.?demand|no (contract|commitment)'], ['Savings Plan: a promise, cheaper', 'saving|reserved|promise|commit|one or three|1 or 3'], ['Spot: cheap, can be taken back', 'spot']],
    src: AWS + 'AWSEC2/latest/UserGuide/instance-purchasing-options.html',
  },
  {
    id: 'aws-rds-dynamodb', level: 1,
    q: 'RDS or DynamoDB: what is the difference, and when do you choose which?',
    a: 'RDS is a managed SQL database, for example PostgreSQL. It has tables, joins and transactions, and I can ask any question. DynamoDB is NoSQL: I read items by their key, and it grows almost without limit. I start with RDS. I take DynamoDB when I know all my queries and the traffic is very high.',
    pic: { kind: 'compare', heads: ['RDS', 'DynamoDB'], rows: [
      ['Kind', 'SQL tables', 'NoSQL items'],
      ['Joins', 'yes', 'no'],
      ['New questions later', 'easy', 'plan the keys first'],
      ['Servers to choose', 'yes', 'no'],
      ['Very high traffic', 'takes work', 'made for it'],
      ['Good for', 'shop, invoices', 'sessions, carts'],
    ], say: ['RDS runs PostgreSQL, MySQL and others for you.', 'DynamoDB cannot join two tables.', 'With DynamoDB you design the keys from the queries.', 'RDS has an instance size. DynamoDB has no server.', 'DynamoDB spreads the data over many machines by itself.', 'Not sure? Start with RDS and PostgreSQL.'] },
    trap: 'Do not say "NoSQL has no transactions". DynamoDB has them. The real difference is: you must know your queries before you design the table.',
    points: [['RDS: SQL, tables, joins', 'sql|relational|joins?\\b|postgres|mysql'], ['DynamoDB: NoSQL, read by key', 'nosql|no sql|\\bkeys?\\b|key.?value|document'], ['DynamoDB for very high traffic', 'high|scal|without limit|grow|million|huge|traffic|massive|serverless'], ['Choose by the queries', 'quer|access pattern|any question|relation|transaction|structur|depend']],
    src: AWS + 'amazondynamodb/latest/developerguide/SQLtoNoSQL.WhyDynamoDB.html',
  },
  {
    id: 'aws-lambda', level: 1,
    q: 'What is AWS Lambda, and what does serverless mean?',
    a: 'Lambda runs my function when an event comes, for example an HTTP request or a new file in S3. Serverless means that there are servers, but I do not see or manage them. It scales by itself, and I pay only while my code runs. When nobody calls it, nothing runs.',
    pic: { kind: 'time', end: 12, rows: [
      { name: 'Requests', bars: [[1, 1.4, '', 'now'], [6, 6.4, '', 'now'], [7.2, 7.6, '', 'now']] },
      { name: 'EC2: you pay', bars: [[0, 12, 'all day and night', 'bad']] },
      { name: 'Lambda: you pay', bars: [[1, 2.5, 'run', 'good'], [6, 7.5, 'run', 'good']] },
      { name: 'a second copy', bars: [[7.2, 8.7, 'run', 'good']] },
    ], steps: [
      { at: 1, say: 'An event comes: a request, a file, a message.' },
      { at: 4, say: 'Lambda starts your function, then stops. The server on EC2 waits.' },
      { at: 8.1, say: 'Two requests at one time: Lambda starts two copies by itself.' },
      { at: 12, say: 'No server to manage. You pay only while the code runs.' },
    ] },
    code: `import json

def handler(event, context):
    query = event.get("queryStringParameters") or {}
    return {
        "statusCode": 200,
        "headers": {"content-type": "application/json"},
        "body": json.dumps({"hello": query.get("name", "you")}),
    }`, lang: 'python',
    trap: 'One run has a time limit. Many books say 15 minutes. Today AWS lists 30 minutes for a normal function, so check the quotas page. For longer work use a container.',
    points: [['Runs when an event comes', 'event|trigger|when (it is|someone|a request|called|something)|request|in response|on.?demand|invok'], ['No servers to manage', '(not|no|without|never).{0,30}(server|manage|infrastructure)|aws (manages|takes care|handles|runs)'], ['Scales by itself', 'scal|by itself|automatic|more copies'], ['Pay only while it runs', 'pay|billed|\\bcosts?\\b|charged']],
    src: AWS + 'lambda/latest/dg/welcome.html',
  },
  {
    id: 'aws-docker-image-container', level: 1,
    q: 'What is Docker? What is the difference between an image and a container?',
    a: 'Docker puts my app and everything it needs into one package. This package is the image: it is read-only, like a class. A container is a running image, like an object. From one image I can start many containers, and they work the same on my laptop and on the server.',
    pic: { kind: 'lanes', lanes: ['Dockerfile', 'Image', 'Containers'], code: 'docker build -t shop:1 .\ndocker run -d --name a -p 8001:8000 shop:1\ndocker run -d --name b -p 8002:8000 shop:1\ndocker rm -f a', steps: [
      { put: [['Python', 'packages', 'your code'], [], []], say: 'The Dockerfile is the recipe: a text file with the steps.' },
      { line: 1, put: [['Python', 'packages', 'your code'], ['shop:1'], []], say: 'build makes an image. It never changes.' },
      { line: 2, put: [['Python', 'packages', 'your code'], ['shop:1'], ['+a runs']], say: 'run starts a container from the image.' },
      { line: 3, put: [['Python', 'packages', 'your code'], ['shop:1'], ['+a runs', '+b runs']], say: 'One image, many containers.' },
      { line: 4, put: [['recipe'], ['+shop:1 is still here'], ['!a is gone, with its data', '+b runs']], say: 'Recipe, package, running copy. Delete a copy: the image stays.' },
    ] },
    code: `docker build -t shop:1 .                      # recipe -> image
docker run -d --name a -p 8001:8000 shop:1     # image -> container
docker ps                                      # what is running?
docker logs a                                  # what does it say?
docker exec -it a sh                           # look inside
docker rm -f a                                 # stop and delete`, lang: 'bash',
    trap: 'Files that a container writes inside itself are lost when you delete it. Put data in a volume, a database or S3.',
    points: [['Image: a read-only package of the app', 'image.{0,80}(read.?only|package|template|class|blueprint|everything|recipe|never changes|immutable)|package'], ['Container: a running image', 'running|instance of|object|started|starts'], ['Works the same everywhere', 'same|everywhere|any (machine|computer|server)|my (laptop|machine)|consisten|portab|dependenc|everything it needs']],
    src: DOCKER + 'learn/content/what-is-a-container/',
  },
  {
    id: 'aws-docker-vm', level: 1,
    q: 'What is the difference between a container and a virtual machine?',
    a: 'A virtual machine is a whole computer in software, with its own operating system and kernel. A container shares the kernel of the machine it runs on, and brings only the app and its packages. So a container is smaller and starts faster. A virtual machine is separated more strongly.',
    pic: live(`<div class="two"><div class="k1"><b>Virtual machines</b><div class="r"><div class="p"><div class="t nw">App A</div><div class="t no">Own system + kernel</div></div><div class="p"><div class="t nw">App B</div><div class="t no">Own system + kernel</div></div></div><div class="t">Hypervisor</div><div class="t">Hardware</div><p>Big, starts slowly.<br>Strong walls.</p></div><div class="k2"><b>Containers</b><div class="r"><div class="p"><div class="t nw">App A</div><div class="t">Packages</div></div><div class="p"><div class="t nw">App B</div><div class="t">Packages</div></div></div><div class="t">Docker</div><div class="t ok">One kernel for all</div><div class="t">Hardware</div><p>Small, starts fast.<br>Thinner walls.</p></div></div>`,
      `.two>div{display:flex;flex-direction:column;gap:6px}.r{display:grid;grid-template-columns:1fr 1fr;gap:6px}.p{padding:5px;display:grid;gap:5px;align-content:start}.p>.t{padding:4px 2px}.s p{font-weight:700}@container stage (max-width:460px){.r{gap:4px}.p{padding:0;border:0}.t,.p>.t{padding:4px 1px}}`,
      [
        ['Virtual machine', 'Each app brings a complete operating system.'],
        ['Container', 'All containers share one kernel. They bring only app and packages.'],
        ['Side by side', 'VM: own kernel, big, strong walls. Container: shared kernel, small, fast.', '.two .no,.two .ok{border-width:4px}'],
      ]),
    trap: 'It is not one or the other. In the cloud, containers often run inside virtual machines. EC2 is a virtual machine, and you can run Docker on it.',
    points: [['VM: its own operating system', '(virtual machine|\\bvms?\\b).{0,90}(own|whole|full|complete|entire|guest)|guest os|own (operating system|os|kernel)|hypervisor'], ['Container: shares the kernel', 'shar.{0,30}(kernel|os|operating|host)|kernel'], ['Container is smaller and faster', 'small|fast|light|quick|less (memory|space|resources)|seconds']],
    src: DOCKER + 'learn/content/what-is-a-container/',
  },
  {
    id: 'aws-cloudwatch', level: 1,
    q: 'What is CloudWatch? How do you know that your app has a problem?',
    a: 'CloudWatch collects logs and metrics from AWS services and from my app. Logs are text lines. Metrics are numbers over time, such as errors or CPU. I set an alarm on a metric, for example on the error rate. When it is too high, I get a message before the users write to me.',
    pic: { kind: 'lanes', lanes: ['Your app', 'CloudWatch', 'You'], steps: [
      { put: [['"payment failed"'], [], []], say: 'Your app writes a line. A container or a Lambda just prints it.' },
      { put: [['5 errors in a minute'], ['log: "payment failed"'], []], say: 'Logs: text. They tell you what happened.' },
      { put: [[], ['log: "payment failed"', 'metric: errors = 5'], []], say: 'Metrics: numbers over time. They tell you how much.' },
      { put: [[], ['log: "payment failed"', 'metric: errors = 5', '!alarm: more than 3'], []], say: 'An alarm watches one number and a limit.' },
      { put: [['app prints, AWS counts'], ['+logs: what happened', '+metrics: how much', '+alarm: too much!'], ['+message to your phone']], say: 'Logs explain, metrics count, alarms call you.' },
    ] },
    code: `aws cloudwatch put-metric-alarm \\
  --alarm-name too-many-5xx \\
  --namespace AWS/ApplicationELB \\
  --metric-name HTTPCode_Target_5XX_Count \\
  --dimensions Name=LoadBalancer,Value="$ALB" \\
  --statistic Sum --period 60 --evaluation-periods 3 \\
  --threshold 10 --comparison-operator GreaterThanThreshold \\
  --alarm-actions "$SNS_TOPIC_ARN"`, lang: 'bash',
    trap: 'CloudWatch is not CloudTrail. CloudWatch: how is my app? CloudTrail: who did what in my AWS account? Also set how long logs are kept, or you pay for them for ever.',
    points: [['Logs: what happened', '\\blogs?\\b|text lines|messages'], ['Metrics: numbers over time', 'metric|cpu|number|graph|dashboard|error rate|latency'], ['An alarm sends a message', 'alarm|alert|notif|get a message|tells? me']],
    src: AWS + 'AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html',
  },
  {
    id: 'aws-host-react', level: 1,
    q: 'How do you put a React app online on AWS?',
    a: 'A React app without a server is only files. I run the build, upload the files to a private S3 bucket, and put CloudFront in front. CloudFront gives HTTPS and fast copies near the users. The easy way is Amplify Hosting: I connect my Git repository and it does all this.',
    pic: { kind: 'flow', boxes: [['npm run build', 'HTML, CSS, JS in dist/'], ['S3 bucket', 'private, keeps the files'], ['CloudFront', 'HTTPS, copies near the user'], ['Browser', 'runs the React app']], steps: [
      { at: 0, say: 'The build makes normal files. No Node server is needed.' },
      { at: 1, say: 'Upload the files to a private bucket.' },
      { at: 2, say: 'CloudFront reads the bucket and gives HTTPS and speed.' },
      { at: 3, tone: 'wait', say: '/account is not a file. CloudFront must send index.html instead.' },
      { at: [0, 1, 2, 3], tone: 'good', say: 'Build, S3, CloudFront, browser. Amplify Hosting does all this for you.' },
    ] },
    code: `npm run build

# files with a hash in the name: keep for a year
aws s3 sync dist s3://my-shop-web --delete --exclude index.html \\
  --cache-control "public,max-age=31536000,immutable"

# index.html last, and never old
aws s3 cp dist/index.html s3://my-shop-web/index.html \\
  --cache-control "no-cache"`, lang: 'bash',
    trap: 'Next.js with server rendering is not only files. It needs a server: Amplify Hosting, or a container on ECS. And no secret keys in a React build: everybody can read them.',
    points: [['Build makes static files', 'build|static|files'], ['Files in S3', '\\bs3\\b|bucket'], ['CloudFront: HTTPS and speed', 'cloudfront|\\bcdn\\b|https'], ['Or Amplify Hosting', 'amplify|vercel|netlify']],
    src: AWS + 'AmazonCloudFront/latest/DeveloperGuide/getting-started-secure-static-website-cloudformation-template.html',
  },

  // ---------- 2 medium ----------
  {
    id: 'aws-iam-role-user', level: 2,
    q: 'What is the difference between an IAM user and an IAM role? Which one does your app use?',
    a: 'A user is one person or program with its own long-lived password or access key. A role has no password. Somebody or something takes the role for a short time and gets temporary keys. My app on EC2, ECS or Lambda uses a role, so there is no key in the code that can leak.',
    pic: { kind: 'time', end: 12, rows: [
      { name: 'User key', bars: [[0, 12, 'the same key for months', 'bad']] },
      { name: 'Role keys', bars: [[0, 3.9, 'key 1', 'good'], [4, 7.9, 'key 2', 'good'], [8, 12, 'key 3', 'good']] },
      { name: 'Thief, user key', bars: [[5, 12, 'the stolen key works on', 'bad']] },
      { name: 'Thief, role key', bars: [[5, 7.9, 'works', 'wait']] },
    ], marks: [[5, 'Key stolen', 'bad']], steps: [
      { at: 3, say: 'User: one key that stays. Role: a key that ends soon.' },
      { at: 5, say: 'AWS gives your app a new role key by itself. Now somebody steals.' },
      { at: 8, say: 'The role key ends by itself. The thief is out.' },
      { at: 12, say: 'Role for apps: short keys. A user key works until you stop it.' },
    ] },
    code: `{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Principal": { "Service": "ecs-tasks.amazonaws.com" },
    "Action": "sts:AssumeRole"
  }]
}`, lang: 'json',
    trap: 'People should not get IAM users with keys either. AWS says: people log in with IAM Identity Center and also get temporary keys.',
    points: [['User: long-lived password or key', 'user.{0,90}(long|permanent|password|access key|person|fixed|static|own)'], ['Role: taken for a time, temporary keys', 'tempor|short|assum|expire|for a (short )?time|takes? the role'], ['Apps on AWS use a role', '(app|ec2|ecs|lambda|server|service|program|container|code).{0,60}role|role.{0,60}(app|ec2|ecs|lambda|service|server|container)'], ['No key in the code', 'no (access )?keys?\\b|leak|hard.?cod|(not|never|without|do not).{0,30}(keys?|secret|credential)|stolen']],
    src: AWS + 'IAM/latest/UserGuide/best-practices.html',
  },
  {
    id: 'aws-s3-private-file', level: 2,
    q: 'A file in S3 is private. How do you let one user download it?',
    a: 'The bucket stays private. My API checks that the user is logged in and owns the file. Then it makes a presigned URL: a link to this one file that is signed and ends after some minutes. The browser downloads straight from S3, so my server does not carry the file.',
    pic: { kind: 'lanes', lanes: ['Browser', 'Your API', 'S3 (private)'], code: 'url = s3.generate_presigned_url(\n    "get_object",\n    Params={"Bucket": B, "Key": key},\n    ExpiresIn=300)', steps: [
      { put: [['GET bill-7.pdf'], [], ['bill-7.pdf', '!403 without a signature']], say: 'The bucket is private. A direct request gets 403.' },
      { put: [['"I want bill 7"'], ['logged in? owner?'], ['bill-7.pdf']], say: 'The browser asks your API. The API checks the owner.' },
      { line: [1, 2, 3, 4], put: [[], ['+makes a signed link'], ['bill-7.pdf']], say: 'The API signs a link: this file, read only, 5 minutes.' },
      { put: [['signed link'], ['has no more work'], ['bill-7.pdf']], say: 'The browser gets the link and goes to S3 itself.' },
      { put: [['+bill-7.pdf'], ['+checked the owner', '+signed link, 5 min'], ['+still private']], say: 'API checks and signs. S3 sends the file. The bucket stays private.' },
    ] },
    code: `@app.get("/bills/{bill_id}")
def bill(bill_id: int, user: CurrentUser):
    bill = bills.get(bill_id)
    if bill is None or bill.owner != user.id:
        raise HTTPException(404)
    url = s3.generate_presigned_url(
        "get_object",
        Params={"Bucket": "my-bills", "Key": bill.key},
        ExpiresIn=300,
    )
    return {"url": url}`, lang: 'python',
    trap: 'Everybody who has the link can use it until it ends, also more than one time. So keep the time short. It also ends when the keys that signed it end.',
    points: [['A presigned URL', 'pre.?signed|signed (url|link|cookie)|temporary (url|link)|link.{0,40}(expire|ends|minutes)'], ['It ends after a short time', 'expir|minutes|short|ends|time.?limited|temporar|limited time|seconds'], ['The API first checks the user', '(check|verif|authenticat|authoriz|makes? sure|owns|owner|logged in|permission)'], ['The bucket stays private', '(stay|keep|remain|still|is|bucket).{0,16}private|not public|block public']],
    src: AWS + 'AmazonS3/latest/userguide/using-presigned-url.html',
  },
  {
    id: 'aws-s3-storage-classes', level: 2,
    q: 'What are S3 storage classes? How do you choose one?',
    a: 'A storage class is a balance: cheaper storage, but reading costs more or takes longer. Standard is for files I read often. Infrequent Access is for files I need rarely, but at once. Glacier is for archives. If I do not know, I use Intelligent-Tiering. A lifecycle rule moves old files by itself.',
    pic: { kind: 'choose', asks: [['Do you know how often you read it?', 'no', 'Intelligent-Tiering', 'S3 moves the file for you'], ['Do you read it often?', 'yes', 'Standard', 'no extra fee for reading'], ['Must it open at once?', 'yes', 'Standard-IA', 'cheaper to keep, a fee to read']], last: ['Glacier', 'archive: wait minutes or hours'], steps: [
      { way: [], say: 'All classes keep the same file. The price and the wait differ.' },
      { way: ['no'], tone: 'good', say: 'You do not know: let S3 decide.' },
      { way: ['yes', 'yes'], tone: 'good', say: 'Product images: Standard.' },
      { way: ['yes', 'no', 'yes'], tone: 'good', say: 'Last year\'s bills: Standard-IA. Rare, but it must open at once.' },
      { way: ['yes', 'no', 'no'], tone: 'good', say: 'Records you must keep for years: Glacier.' },
      { way: 'all', tone: 'good', say: 'Unknown, often, rarely, almost never: four answers.' },
    ] },
    code: `{
  "Rules": [{
    "ID": "old-logs",
    "Status": "Enabled",
    "Filter": { "Prefix": "logs/" },
    "Transitions": [
      { "Days": 30, "StorageClass": "STANDARD_IA" },
      { "Days": 90, "StorageClass": "GLACIER" }
    ],
    "Expiration": { "Days": 365 }
  }]
}`, lang: 'json',
    trap: 'Cheap storage can cost more. Infrequent Access and Glacier have a fee for reading and a minimum time. Glacier Instant Retrieval is an archive class that does open at once.',
    points: [['Cheaper to keep, dearer to read', 'cheap|\\bcosts?\\b|price|fee|balance|trade.?off'], ['Standard: read often', 'standard|often|frequent'], ['Glacier: archives', 'glacier|archiv'], ['A lifecycle rule moves files', 'lifecycle|life cycle|\\brules?\\b|automatic|intelligent|by itself']],
    src: AWS + 'AmazonS3/latest/userguide/storage-class-intro.html',
  },
  {
    id: 'aws-vpc-subnets', level: 2,
    q: 'What is a VPC? What do you put in a public and in a private subnet?',
    a: 'A VPC is my own private network in AWS. I divide it into subnets. A public subnet has a route to the internet gateway: the load balancer goes there. A private subnet has no such route: the app and the database go there. With a NAT gateway, the app can go out, but nobody can come in.',
    pic: { kind: 'nest', tree: 'VPC(Public subnet(Load balancer,NAT gateway),Private subnet(App,Database))', steps: [
      { now: ['VPC'], tag: { VPC: 'your own network' }, say: 'A VPC is your own closed network in one Region.' },
      { now: ['Public subnet'], good: ['Load balancer'], tag: { 'Public subnet': 'route to the internet', 'Load balancer': 'users come in here' }, say: 'Public: it has a route to the internet gateway.' },
      { good: ['Private subnet', 'App', 'Database'], tag: { 'Private subnet': 'no way in from outside' }, say: 'Private: no direct way from the internet. App and database are safe here.' },
      { wait: ['NAT gateway'], now: ['App'], tag: { 'NAT gateway': 'only the way out' }, say: 'The app needs an update from outside: out through NAT.' },
      { now: ['VPC', 'Public subnet'], good: ['Load balancer', 'Private subnet', 'App', 'Database'], wait: ['NAT gateway'], tag: { 'Public subnet': 'internet gateway', 'Load balancer': 'in', 'NAT gateway': 'out', 'Private subnet': 'no way in from outside' }, say: 'Door in public. App and data in private. NAT: only out.' },
    ] },
    trap: 'A subnet is not public because of its name. The route table decides: a route to an internet gateway makes it public. And a NAT gateway costs money every hour.',
    points: [['VPC: your own network', 'network|isolated'], ['Public: route to the internet gateway', 'public.{0,80}(internet|route|gateway|load balancer|reach)|internet gateway'], ['Private: app and database', 'private.{0,140}(database|app|server|\\bdb\\b|\\brds\\b|backend)|(database|\\bdb\\b|\\brds\\b).{0,50}private'], ['NAT: out, but not in', '\\bnat\\b|go(es)? out|outbound|outgoing']],
    src: AWS + 'vpc/latest/userguide/configure-subnets.html',
  },
  {
    id: 'aws-security-group-nacl', level: 2,
    q: 'What is the difference between a security group and a network ACL?',
    a: 'A security group is the firewall of one resource, such as a server or a database. It has only allow rules and it is stateful: the answer to an allowed request goes out by itself. A network ACL is for a whole subnet, has allow and deny rules, and is stateless. Mostly I work with security groups.',
    pic: { kind: 'compare', heads: ['Security group', 'Network ACL'], rows: [
      ['Protects', 'one resource', 'a whole subnet'],
      ['Allow rules', 'yes', 'yes'],
      ['Deny rules', 'no', 'yes'],
      ['Answer goes out by itself', 'yes', 'no'],
      ['Which rule counts', 'all together', 'first that fits'],
      ['You use it', 'always', 'rarely, extra wall'],
    ], say: ['One is at the door of the server, one at the street.', 'Both can open a port.', 'Only the network ACL can block one bad address.', 'Stateful: it remembers. Stateless: you need a rule for each direction.', 'The ACL reads its rules from the lowest number.', 'Security groups do the work. The ACL is a second wall.'] },
    code: `# the database accepts only servers of the app group
aws ec2 authorize-security-group-ingress \\
  --group-id "$DB_SG" \\
  --protocol tcp --port 5432 \\
  --source-group "$APP_SG"`, lang: 'bash',
    trap: 'Do not open the database to 0.0.0.0/0, which means everybody. Write the security group of the app as the source. Then it also works when the servers and their addresses change.',
    points: [['Security group: for one resource', 'security groups?.{0,90}(instance|resource|server|one|ec2|database)|instance level|resource level'], ['Network ACL: for a subnet', 'subnet'], ['Stateful and stateless', 'stateful|stateless|remember|by itself|automatic|both directions|return traffic'], ['Only the ACL can deny', 'deny|block|only allow|allow only|allow rules']],
    src: AWS + 'vpc/latest/userguide/infrastructure-security.html',
  },
  {
    id: 'aws-load-balancer', level: 2,
    q: 'What is an Application Load Balancer? How is it different from a Network Load Balancer?',
    a: 'It is the front door of my app. It takes the HTTPS requests, looks at the path or the host name, and sends each request to a healthy server or container. It understands HTTP, that is layer 7. A Network Load Balancer works with TCP and UDP, layer 4: it is very fast, but does not see the path.',
    pic: { kind: 'tree', tree: 'Load balancer(Rule: /api/*(API 1,API 2),Rule: all others(Web 1,Web 2))', steps: [
      { now: ['Load balancer'], tag: { 'Load balancer': 'HTTPS ends here' }, say: 'All users come to one address. The certificate is here.' },
      { now: ['Load balancer', 'Rule: /api/*'], good: ['API 1'], off: ['Rule: all others', 'Web 1', 'Web 2'], tag: { 'Load balancer': 'GET /api/items' }, say: 'It reads the path. /api goes to the API group.' },
      { now: ['Load balancer', 'Rule: all others'], good: ['Web 2'], off: ['Rule: /api/*', 'API 1', 'API 2'], tag: { 'Load balancer': 'GET /about' }, say: 'Every other path goes to the web group.' },
      { bad: ['API 1'], good: ['API 2'], now: ['Load balancer', 'Rule: /api/*'], tag: { 'API 1': 'health check fails' }, say: 'API 1 does not answer the health check. It gets no requests.' },
      { now: ['Load balancer'], good: ['Rule: /api/*', 'Rule: all others', 'API 2', 'Web 1', 'Web 2'], bad: ['API 1'], tag: { 'Load balancer': 'one door, HTTPS', 'API 1': 'ill: no requests' }, say: 'One door, rules by path, only healthy servers. That is layer 7.' },
    ] },
    trap: 'Give the health check its own light path, such as /health. If it asks the database, one slow database makes all servers look ill at the same time.',
    points: [['Sends requests to several servers', 'send|distribut|spread|share|forward|front door|rout'], ['Only to healthy ones', 'health'], ['ALB: HTTP, by path or host', 'http|layer 7|l7|path|host'], ['NLB: TCP and UDP, very fast', '\\btcp\\b|\\budp\\b|layer 4|\\bl4\\b']],
    src: AWS + 'elasticloadbalancing/latest/application/introduction.html',
  },
  {
    id: 'aws-auto-scaling', level: 2,
    q: 'What is auto scaling, and how do you set it up?',
    a: 'Auto scaling adds servers when there is much work and removes them when there is little. I set a minimum, a maximum and a target, for example 50 percent CPU. AWS then keeps the group near this target. It also replaces a server that is not healthy. My servers must keep no data on themselves.',
    pic: { kind: 'time', end: 12, rows: [
      { name: 'Users', bars: [[0, 3, 'few', 'now'], [3, 8, 'many', 'wait'], [8, 12, 'few', 'now']] },
      { name: 'Server 1', bars: [[0, 6, 'works', 'good'], [6, 6.8, '', 'bad'], [7.2, 12, 'new one', 'good']] },
      { name: 'Server 2', bars: [[0, 12, 'works', 'good']] },
      { name: 'Server 3', bars: [[3.8, 4.6, 'start', 'wait'], [4.6, 9, 'helps', 'good']] },
      { name: 'Server 4', bars: [[3.8, 4.6, 'start', 'wait'], [4.6, 9, 'helps', 'good']] },
    ], steps: [
      { at: 3, say: 'The minimum is two servers. The target is 50 percent CPU.' },
      { at: 5.5, say: 'Many users: CPU goes up. Two more servers start.' },
      { at: 7.5, say: 'Server 1 is not healthy. The group replaces it.' },
      { at: 12, say: 'Work goes up: add. Work goes down: remove. Ill: replace.' },
    ] },
    code: `{
  "TargetValue": 50.0,
  "PredefinedMetricSpecification": {
    "PredefinedMetricType": "ASGAverageCPUUtilization"
  }
}`, lang: 'json',
    trap: 'New servers need time to start. For a big sale at 10:00, add them before 10:00. And a maximum protects your bill.',
    points: [['Adds and removes servers by itself', 'add|remov|more servers|scal(e|es|ing) (out|in|up|down)|increas|grow'], ['Minimum, maximum and a target', 'minimum|maximum|\\bmin\\b|\\bmax\\b|target|cpu|metric|threshold'], ['Replaces unhealthy servers', 'replac|unhealthy|not healthy|heal'], ['No data on the servers', 'stateless|no (data|state|session)|(not|never).{0,30}(data|session|state|files)|session']],
    src: AWS + 'autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html',
  },
  {
    id: 'aws-ec2-ecs-lambda', level: 2,
    q: 'EC2, ECS with Fargate or Lambda: which one do you choose for your app?',
    a: 'I look at the work. For short work that starts from an event, or for few requests, I take Lambda. For a web API that runs all the time, I put it in a container on ECS with Fargate. I take EC2 only when I need control of the machine, for example a special GPU or system.',
    pic: { kind: 'choose', asks: [['Do you need control of the machine?', 'yes', 'EC2', 'special GPU, system or licence'], ['Short work, started by an event?', 'yes', 'Lambda', 'nothing runs when nobody calls']], last: ['ECS + Fargate', 'a container that runs all the time'], steps: [
      { way: [], say: 'Start with the work, not with the service.' },
      { way: ['yes'], tone: 'good', say: 'Your own model on a special GPU: EC2.' },
      { way: ['no', 'yes'], tone: 'good', say: 'Make a small image after each upload: Lambda.' },
      { way: ['no', 'no'], tone: 'good', say: 'A FastAPI server for the whole day: container on Fargate.' },
      { way: 'all', tone: 'good', say: 'Machine: EC2. Short event: Lambda. Always on: container.' },
    ] },
    trap: 'You can use several in one app: the API on ECS and the image work in Lambda. App Runner is in many old lists, but AWS closed it for new customers and names ECS Express Mode instead.',
    points: [['Lambda: short work from an event', 'lambda.{0,90}(short|event|few|small|rare|sometimes|trigger|spik|irregular|background)|(short|event|few|spik|trigger).{0,60}lambda'], ['ECS, Fargate: container, always on', '(ecs|fargate|container).{0,90}(long|all the time|always|\\bapi\\b|web|steady|constant|whole|run)|(all the time|always|long|steady|constant).{0,90}(ecs|fargate|container)'], ['EC2: control of the machine', 'ec2.{0,90}(control|gpu|special|system|custom|\\bos\\b|full)|control'], ],
    src: AWS + 'decision-guides/latest/decision-guides/choosing-aws-compute-service.html',
  },
  {
    id: 'aws-ecs-fargate', level: 2,
    q: 'What is ECS? What are a task definition, a task, a service and Fargate?',
    a: 'ECS runs my containers. The task definition is the plan: which image, how much CPU and memory, which role. A task is one running copy of this plan. A service keeps the number of tasks I want, and starts a new one if one dies. Fargate runs the tasks without servers that I manage.',
    pic: { kind: 'nest', tree: 'Cluster(Service: keep 2(Task 1(Container A),Task 2(Container B)))', steps: [
      { now: ['Container A'], tag: { 'Container A': 'your image from ECR' }, say: 'Your image is in ECR, the store for images.' },
      { now: ['Task 1'], good: ['Container A'], tag: { 'Task 1': 'made from the plan' }, say: 'Plan = task definition: image, CPU, memory, role. A task runs it.' },
      { now: ['Service: keep 2'], good: ['Task 1', 'Task 2', 'Container A', 'Container B'], say: 'The service keeps two tasks alive.' },
      { now: ['Service: keep 2'], good: ['Task 1', 'Container A'], bad: ['Task 2', 'Container B'], tag: { 'Task 2': 'dies: start a new one' }, say: 'A task dies. The service starts a new one.' },
      { now: ['Cluster', 'Service: keep 2'], good: ['Task 1', 'Task 2', 'Container A', 'Container B'], tag: { Cluster: 'on Fargate: no servers', 'Service: keep 2': 'keeps the number', 'Task 1': 'one running copy', 'Task 2': 'one running copy' }, say: 'Definition: plan. Task: copy. Service: keeps the number. Fargate: no servers.' },
    ] },
    code: `{
  "family": "shop-api",
  "requiresCompatibilities": ["FARGATE"],
  "networkMode": "awsvpc",
  "cpu": "256", "memory": "512",
  "executionRoleArn": "arn:aws:iam::111122223333:role/pull-image",
  "taskRoleArn": "arn:aws:iam::111122223333:role/shop-api",
  "containerDefinitions": [{
    "name": "api",
    "image": "111122223333.dkr.ecr.ap-south-1.amazonaws.com/shop:1",
    "portMappings": [{ "containerPort": 8000 }]
  }]
}`, lang: 'json',
    trap: 'Two roles, often mixed up. The execution role lets ECS pull the image and read secrets at the start. The task role is for your code, for example to read S3.',
    points: [['Task definition: the plan', 'definition.{0,80}(plan|blueprint|recipe|template|image|cpu|describ)|blueprint'], ['Task: one running copy', 'tasks?\\b.{0,40}(running|copy|instance|one)|running (copy|instance|container)'], ['Service: keeps the number of tasks', 'service.{0,80}(keep|number|maintain|restart|desired|new one|alive|replac)|desired count'], ['Fargate: no servers to manage', 'fargate.{0,80}(without|no\\b|serverless|not|do not|does not|aws)|serverless']],
    src: AWS + 'AmazonECS/latest/developerguide/Welcome.html',
  },
  {
    id: 'aws-sqs-sns', level: 2,
    q: 'What is the difference between SQS and SNS? When do you use them together?',
    a: 'SQS is a queue: a message waits until one worker takes it, does the work and deletes it. SNS is a loudspeaker: it pushes one message to all subscribers at once. Together: SNS sends an order to several queues, and each team has its own queue and its own speed.',
    pic: { kind: 'lanes', lanes: ['Shop', 'SNS topic', 'SQS queues', 'Workers'], steps: [
      { put: [['order 7'], [], [], []], say: 'A customer buys. Two teams must know it: mail and stock.' },
      { put: [[], ['order 7'], [], []], say: 'The shop tells SNS one time, and answers the customer.' },
      { put: [[], ['sent to all'], ['mail: order 7', 'stock: order 7'], []], say: 'SNS pushes a copy to each queue. That is called fan-out.' },
      { put: [[], ['sent to all'], ['stock: order 7'], ['+mail sent, deleted', '!stock worker is down']], say: 'One worker is down. Its message waits in the queue.' },
      { put: [['+one message'], ['+SNS: push to all'], ['+SQS: waits for one'], ['+mail sent', '+stock changed']], say: 'SNS: one message to many. SQS: it waits until one worker is ready.' },
    ] },
    code: `while True:
    got = sqs.receive_message(QueueUrl=url, WaitTimeSeconds=20,
                              MaxNumberOfMessages=10)
    for m in got.get("Messages", []):
        send_mail(m["Body"])           # first the work
        sqs.delete_message(            # then delete
            QueueUrl=url, ReceiptHandle=m["ReceiptHandle"])`, lang: 'python',
    trap: 'A normal queue can give the same message two times. So the work must be safe to repeat. Messages that fail again and again go to a dead-letter queue, where you can look at them.',
    points: [['SQS: a queue, one worker takes it', 'queue|\\bwaits?\\b|pull|poll|one (worker|consumer)|worker'], ['SNS: pushes to all subscribers', 'push|subscri|publish|pub.?sub|to all|to many|broadcast|topic|everyone|several'], ['Together: fan-out', 'fan.?out|together|(several|many|multiple|each|own|two|different).{0,20}queues?|sns.{0,60}(queue|sqs)']],
    src: AWS + 'decision-guides/latest/decision-guides/sns-or-sqs-or-eventbridge.html',
  },
  {
    id: 'aws-api-gateway', level: 2,
    q: 'What does API Gateway do? Why not call Lambda directly?',
    a: 'API Gateway is the public door in front of my functions. It gives an HTTPS address, sends each path to the right Lambda, checks the login token, and limits too many requests. So my code does only its own work. For one simple function, a Lambda function URL can be enough.',
    pic: { kind: 'flow', boxes: [['Browser', 'GET /orders + token'], ['Token good?', 'if not: 401'], ['Too many requests?', 'if yes: 429'], ['Which path?', '/orders or /users'], ['Your Lambda', 'only the real work']], steps: [
      { at: 0, say: 'The browser calls one public HTTPS address.' },
      { at: 1, tone: 'bad', say: 'Gateway checks the token. A wrong one stops here: 401.' },
      { at: 2, tone: 'bad', say: 'Too many requests stop here: 429. Your code does not run.' },
      { at: 3, say: 'Each path has its own function.' },
      { at: [1, 2, 3, 4], tone: 'good', say: 'The gateway checks, limits and routes. Lambda does the work.' },
    ] },
    code: `def handler(event, context):
    # the gateway has already checked the token
    login = event["requestContext"]["authorizer"]["jwt"]
    user = login["claims"]["sub"]
    route = event["routeKey"]              # "GET /orders"
    if route == "GET /orders":
        return {"orders": orders_of(user)} # becomes JSON, 200
    return {"statusCode": 404, "body": "no such route"}`, lang: 'python',
    trap: 'There are two kinds. HTTP API is simple and cheaper. REST API has more: API keys, a limit for each client, request checks, WAF. By default, a slow answer is cut after about 30 seconds.',
    points: [['A public HTTPS door for the API', 'door|https|public|endpoint|entry|front|address|expose|\\burl\\b'], ['Sends a path to the right function', 'rout|path|right lambda|forward|sends'], ['Checks the login', 'token|auth|login|\\bjwt\\b|cognito'], ['Limits requests', 'limit|throttl|too many|quota|429']],
    src: AWS + 'apigateway/latest/developerguide/http-api-vs-rest.html',
  },
  {
    id: 'aws-secrets', level: 2,
    q: 'Where do you keep passwords and API keys for an app on AWS?',
    a: 'Not in the code, not in Git and not in the Docker image. I put them in Secrets Manager. The app has an IAM role that may read only this secret, and gets it when it starts. Secrets Manager encrypts the value and can change the password by itself. For normal settings I use Parameter Store.',
    pic: { kind: 'lanes', lanes: ['Git and image', 'Secrets Manager', 'Running app'], steps: [
      { put: [['!DB_PASSWORD=...'], [], []], say: 'A password in Git stays in the history, and everybody can read it.' },
      { put: [['only the name: prod/db'], ['prod/db: encrypted'], []], say: 'The code knows only the name of the secret.' },
      { put: [['only the name: prod/db'], ['prod/db: encrypted'], ['IAM role: may read']], say: 'The app has a role. The role may read this one secret.' },
      { put: [['+only the name'], ['+encrypted', '+can change by itself', '+CloudTrail: who read it'], ['+reads it at the start']], say: 'Name in the code, value in Secrets Manager, key is the role.' },
    ] },
    code: `import functools, json, boto3

@functools.lru_cache            # ask one time, then remember
def db_secret():
    sm = boto3.client("secretsmanager")
    got = sm.get_secret_value(SecretId="prod/db")
    return json.loads(got["SecretString"])

password = db_secret()["password"]`, lang: 'python',
    trap: 'ECS reads a secret when a task starts. After you change the password, old tasks still have the old one until you start new tasks. A .env file is fine on your laptop, but put it in .gitignore.',
    points: [['Never in the code or in Git', '(not|never|no|out of|outside).{0,40}(code|git|repo|image|hard)'], ['In Secrets Manager', 'secrets? manager|parameter store|vault|\\bssm\\b'], ['The app reads it with an IAM role', '\\broles?\\b|\\biam\\b'], ['Encrypted, can be changed', 'encrypt|rotat|change the password|\\bkms\\b']],
    src: AWS + 'secretsmanager/latest/userguide/intro.html',
  },
  {
    id: 'aws-cloudfront', level: 2,
    q: 'What does CloudFront do? You publish a new version, and users see the old one. Why?',
    a: 'CloudFront is a CDN. It keeps copies of my files in many places in the world, so users get them from near. The old version is still in this cache. So I give files a hash in the name, and I let index.html be checked every time. In a hurry I can invalidate the path.',
    pic: { kind: 'lanes', lanes: ['User in Nepal', 'CloudFront, near', 'S3, far away'], steps: [
      { put: [['wants app.js'], ['no copy yet'], ['app.js, version 1']], say: 'First user: the copy is not there. CloudFront asks S3.' },
      { put: [['version 1, slow'], ['copy of version 1'], ['app.js, version 1']], say: 'CloudFront sends it and keeps a copy.' },
      { put: [['+version 1, fast'], ['copy of version 1'], ['app.js, version 1']], say: 'Next user: from the near copy. S3 has no work.' },
      { put: [['!version 1, too old'], ['!copy of version 1'], ['app.js, version 2']], say: 'You publish version 2 with the same name. The old copy still answers.' },
      { put: [['+version 2'], ['copy of version 1', '+app.9f3c.js'], ['+version 2, new name']], say: 'A new name is a new file: nobody can get the old copy.' },
    ] },
    code: `# in a hurry: throw away the copies
aws cloudfront create-invalidation \\
  --distribution-id "$DIST_ID" --paths "/index.html"

# better: say how long a copy is good
#   app.9f3c.js   Cache-Control: public,max-age=31536000,immutable
#   index.html    Cache-Control: no-cache`, lang: 'bash',
    trap: 'An invalidation clears CloudFront, but not the cache in the browser of the user. Only a new file name helps there.',
    points: [['Copies near the users', 'near|close|edge|copies|\\bcdn\\b|locations'], ['The old copy is still in the cache', '(old|cache).{0,40}(cache|copy|still)|cached|stale'], ['A new name for each version', 'hash|version|new (file )?name|different name|fingerprint'], ['Or an invalidation', 'invalidat|clear|purge']],
    src: AWS + 'AmazonCloudFront/latest/DeveloperGuide/Invalidation.html',
  },
  {
    id: 'aws-dockerfile-small', level: 2,
    q: 'Your Docker image is big and every build is slow. What do you do?',
    a: 'I start from a small base image, such as slim. I copy the list of packages and install them before I copy my code, so Docker can use its cache when only the code changes. I do not keep the download cache, and I use .dockerignore. If I need build tools, I use a multi-stage build.',
    pic: live(`<p class="h">Size of a small FastAPI app</p>
<div class="row k1"><span>python:3.14</span><i class="b1"></i><b>1.81 GB</b></div>
<div class="row k2"><span>python:3.14-slim</span><i class="b2"></i><b>368 MB</b></div>
<div class="row k2"><span>+ --no-cache-dir</span><i class="b3"></i><b>320 MB</b></div>
<p class="h k3">Build again after one changed line of code</p>
<div class="row k3"><span>code first</span><i class="b4"></i><b>27 s</b></div>
<div class="row k3"><span>packages first</span><i class="b5"></i><b>cached</b></div>`,
      `.s .h{font-weight:700;margin:0 0 7px}.s .h.k3{margin-top:14px}.row{display:grid;grid-template-columns:138px minmax(0,1fr) 62px;gap:8px;align-items:center;margin-bottom:6px}i{display:block;height:20px;border-radius:4px;border:2px solid var(--good);background:var(--good-wash)}.b1,.b4{width:100%;border-color:var(--bad);background:var(--bad-wash)}.b2{width:20.3%}.b3{width:17.7%}.b5{width:8px}.row b{text-align:right}@container stage (max-width:360px){.row{grid-template-columns:124px minmax(0,1fr) 58px;gap:5px}}`,
      [
        ['Full image', 'The full base image has many tools that your app never uses.'],
        ['Slim image', 'slim: the same Python, without the tools. About five times smaller.'],
        ['Order', 'Small base, packages before code. Measured with one small app.'],
      ]),
    code: `FROM python:3.14-slim
WORKDIR /srv

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY app ./app
USER nobody
CMD ["fastapi", "run", "app/main.py", "--port", "8000"]

# .dockerignore:   .git   .env   node_modules   __pycache__`, lang: 'bash',
    trap: 'A multi-stage build does not always make the image smaller. It helps when the build needs tools that the running app does not need, for example Node to build a React app and then only nginx.',
    points: [['A small base image', 'slim|small base|alpine|distroless|smaller (base )?image|minimal'], ['Packages first, then the code', 'before.{0,40}code|first|order|layer|cache when|use (the|its) cache'], ['.dockerignore', 'dockerignore|ignore'], ['Multi-stage for build tools', 'multi.?stage|build tools|two stages|separate stage']],
    src: DOCKER + 'build/building/best-practices/',
  },
  {
    id: 'aws-docker-compose', level: 2,
    q: 'What is Docker Compose, and when do you use it?',
    a: 'Compose starts several containers with one command. I describe them in the file compose.yaml, for example my API and a PostgreSQL database. They are in one network, and the API finds the database by the service name, db. I use it on my laptop and in tests. In production I use ECS or Kubernetes.',
    pic: { kind: 'lanes', lanes: ['Your laptop', 'Network of the app'], code: 'services:\n  api:\n    build: .\n    ports: ["8000:8000"]\n    environment:\n      DB_URL: postgresql://postgres:dev@db/postgres\n    depends_on:\n      db: { condition: service_healthy }\n  db:\n    image: postgres:17\n    environment: { POSTGRES_PASSWORD: dev }\n    healthcheck: { test: pg_isready -U postgres }', steps: [
      { put: [['docker compose up'], []], say: 'One file describes everything. One command starts it.' },
      { line: [9, 10, 11, 12], put: [['docker compose up'], ['db: starting']], say: 'The database starts first. The health check asks: are you ready?' },
      { line: [7, 8], put: [['docker compose up'], ['+db: healthy', 'api: starting']], say: 'Only now the API starts.' },
      { line: 6, put: [['docker compose up'], ['+db: healthy', '+api: finds "db"']], say: 'The name of the service is its address: db.' },
      { line: [2, 4, 9], put: [['+localhost:8000'], ['+api', '+db']], say: 'One file, one command: API and database work together.' },
    ] },
    code: `docker compose up --build -d   # build and start all
docker compose ps              # are they healthy?
docker compose logs -f api     # follow the logs of one
docker compose exec db psql -U postgres
docker compose down            # stop, keep the data
docker compose down -v         # also delete the data`, lang: 'bash',
    trap: 'Inside a container, localhost is the container itself, not your laptop. Write db, not localhost, in the database address. This is a very common mistake.',
    points: [['Several containers, one command', '(several|multiple|many|more than one|all).{0,24}(containers|services)|multi.?container|one command|together'], ['One file describes them', 'compose\\.ya?ml|\\byaml\\b|\\byml\\b|\\bfile\\b'], ['They find each other by name', 'service name|by (the |its |their )?(service )?name|network|hostname'], ['For the laptop and tests', 'laptop|local|develop|test|my (own )?(machine|computer)']],
    src: DOCKER + 'compose/how-tos/startup-order/',
  },
  {
    id: 'aws-cicd', level: 2,
    q: 'How does your code get from Git to AWS? Describe your pipeline.',
    a: 'I push to Git. GitHub Actions runs the tests and builds a Docker image. The image gets the commit number as its tag and goes to ECR. Then ECS starts new tasks with this image, and when they are healthy, stops the old ones. The pipeline logs in to AWS with a role, not with a saved key.',
    pic: { kind: 'flow', boxes: [['Push', 'commit 4f2a'], ['Test', 'red: stop here'], ['Build image', 'shop:4f2a'], ['ECR', 'the store for images'], ['ECS', 'new tasks, then stop old']], steps: [
      { at: 0, say: 'You push a commit. The rest runs by itself.' },
      { at: 1, tone: 'bad', say: 'A test fails: nothing goes to the users.' },
      { at: 2, say: 'All green: build one image, with the commit as its name.' },
      { at: 3, say: 'The image goes to ECR. It never changes again.' },
      { at: 4, say: 'New tasks start. Healthy? Then the old ones stop.' },
      { at: [0, 1, 2, 3, 4], tone: 'good', say: 'Push, test, image, ECR, ECS. To go back: start the old image.' },
    ] },
    code: `# what the pipeline does after the tests
TAG=$(git rev-parse --short HEAD)
IMAGE="$ECR/shop:$TAG"

docker build -t "$IMAGE" .
docker push "$IMAGE"

# task.json has the new image name
aws ecs register-task-definition --cli-input-json file://task.json
aws ecs update-service --cluster prod --service shop-api \\
  --task-definition shop-api
aws ecs wait services-stable --cluster prod --services shop-api`, lang: 'bash',
    trap: 'Do not save AWS keys in GitHub. Use OIDC: GitHub proves who it is, and AWS gives a role for some minutes. And do not use the tag latest: you cannot see which version runs.',
    points: [['Tests run first', 'tests?\\b|\\blint'], ['Build an image, push it to ECR', 'image|\\becr\\b|registry|docker'], ['ECS starts the new version', 'ecs|deploy|new (tasks|version|containers)|rolling'], ['Login with a role, no saved key', 'oidc|\\broles?\\b|no (saved |long.?lived )?keys?|temporary']],
    src: 'https://docs.github.com/en/actions/how-tos/secure-your-work/security-harden-deployments/oidc-in-aws',
  },
  {
    id: 'aws-iac', level: 2,
    q: 'What is infrastructure as code? Why not click in the AWS console?',
    a: 'I describe the servers, databases and networks in files, and a tool builds them. The tools are CloudFormation, CDK and Terraform. The files are in Git, so we can review a change, see who made it, and build the same thing again for a test or in another Region. Clicks are forgotten.',
    pic: { kind: 'lanes', lanes: ['Files in Git', 'The tool compares', 'AWS account'], steps: [
      { put: [['bucket', 'database'], [], []], say: 'You write what you want, not the clicks.' },
      { put: [['bucket', 'database'], ['2 to add'], []], say: 'The tool compares the files with the account and shows a plan.' },
      { put: [[], ['done: 2 added'], ['+bucket', '+database']], say: 'You say yes. It builds everything in the right order.' },
      { put: [['database: bigger'], ['1 to change'], ['+bucket', '+database']], say: 'A change is a pull request. The plan shows what will happen.' },
      { put: [['+reviewed, has history'], ['+shows a plan first'], ['+production', '+the same for tests']], say: 'Files, plan, build. The same result every time, also for tests.' },
    ] },
    code: `{
  "Resources": {
    "Uploads": {
      "Type": "AWS::S3::Bucket",
      "DeletionPolicy": "Retain",
      "Properties": {
        "VersioningConfiguration": { "Status": "Enabled" }
      }
    }
  }
}`, lang: 'json',
    trap: 'Read the plan before you say yes. Some changes do not change the database, they delete it and make a new one. And do not click changes by hand later: then the files are not true any more.',
    points: [['Describe the infrastructure in files', 'files?\\b|\\bcode\\b|template|declar|describ'], ['CloudFormation, CDK or Terraform', 'cloudformation|\\bcdk\\b|terraform|pulumi|\\bsam\\b|opentofu'], ['In Git: review and history', '\\bgit\\b|review|history|version|who (made|changed)|track'], ['Build the same again', 'again|same|repeat|reproduc|another region|copy|consisten|identical|environments']],
    src: AWS + 'AWSCloudFormation/latest/UserGuide/Welcome.html',
  },
  {
    id: 'aws-bedrock', level: 2,
    q: 'What is Amazon Bedrock? Why use it and not the API of the model company?',
    a: 'Bedrock gives me language models from several companies through one AWS API. I do not run a GPU. The app logs in with its IAM role, so there is no extra API key, and the bill and the logs are in AWS. With the Converse API I can change the model without new code.',
    pic: { kind: 'tree', tree: 'Your app(Bedrock(Claude,Nova,Llama),Knowledge Base,Guardrails)', steps: [
      { now: ['Your app'], tag: { 'Your app': 'IAM role, no API key' }, say: 'The app uses its IAM role. No extra API key.' },
      { now: ['Your app', 'Bedrock'], good: ['Claude'], tag: { Bedrock: 'one API: Converse' }, say: 'One call for all chat models. AWS runs the GPUs.' },
      { now: ['Your app', 'Bedrock'], good: ['Nova'], tag: { Bedrock: 'same code, new model id' }, say: 'Another model? Change only the model id, then test the answers.' },
      { now: ['Your app'], good: ['Knowledge Base', 'Guardrails'], tag: { 'Knowledge Base': 'RAG with your files', Guardrails: 'blocks bad content' }, say: 'It also has ready parts for RAG and for safety.' },
      { now: ['Your app'], good: ['Bedrock', 'Claude', 'Nova', 'Llama', 'Knowledge Base', 'Guardrails'], tag: { 'Your app': 'IAM role, no API key', Bedrock: 'many models, one API', 'Knowledge Base': 'RAG with your files', Guardrails: 'blocks bad content' }, say: 'Many models, one API, your AWS login. No GPU to manage.' },
    ] },
    code: `import os, boto3

bedrock = boto3.client("bedrock-runtime")
answer = bedrock.converse(
    modelId=os.environ["MODEL_ID"],     # look it up in the console
    system=[{"text": "Answer in one short sentence."}],
    messages=[{"role": "user", "content": [{"text": "What is S3?"}]}],
    inferenceConfig={"maxTokens": 200},
)
print(answer["output"]["message"]["content"][0]["text"])
print(answer["usage"])                  # tokens: this is what you pay`, lang: 'python',
    trap: 'Not every model is in every Region, and new models can come later than at the model company. Check the model list first. Some models also need an extra step for access.',
    points: [['Models from several companies', '(several|many|different|multiple|various).{0,24}(models|companies|providers)|models from|claude|llama|foundation model'], ['One API', '(one|single|same|unified|common).{0,10}(aws )?api|converse'], ['Login with IAM, no extra key', '\\biam\\b|\\brole\\b|no (extra )?(api )?key'], ['No GPU or server to run', '(not|no|without).{0,30}(gpu|server|infrastructure|host)|managed|serverless']],
    src: AWS + 'bedrock/latest/userguide/conversation-inference.html',
  },
  {
    id: 'aws-cost-high', level: 2,
    q: 'The AWS bill is suddenly much too high. What do you do?',
    a: 'First I look, I do not guess. In Cost Explorer I group the cost by service and by day, and find what grew. Then I stop what nobody uses, such as test servers and old disks, and make too big machines smaller. At the end I set a budget with an alarm, so it does not surprise us again.',
    pic: { kind: 'flow', boxes: [['Look', 'Cost Explorer: by service, by day'], ['Find the reason', 'what changed that day?'], ['Stop', 'forgotten servers, disks, NAT'], ['Make smaller', 'size, storage class, log time'], ['Alarm', 'budget: mail before it hurts']], steps: [
      { at: 0, say: 'Which service, since which day? Look at the numbers first.' },
      { at: 1, say: 'Ask what changed: a deploy, a test, a loop, a stolen key.' },
      { at: 2, tone: 'good', say: 'Stop what nobody uses. Ask the owner first.' },
      { at: 3, tone: 'good', say: 'Then smaller machines, cheaper storage, shorter logs.' },
      { at: 4, tone: 'wait', say: 'A budget sends a mail. It does not stop your servers by itself.' },
      { at: [0, 1, 2, 3, 4], tone: 'good', say: 'Look, find, stop, make smaller, set an alarm.' },
    ] },
    code: `aws ce get-cost-and-usage \\
  --time-period Start=2026-12-01,End=2026-12-15 \\
  --granularity DAILY \\
  --metrics UnblendedCost \\
  --group-by Type=DIMENSION,Key=SERVICE`, lang: 'bash',
    trap: 'Do not start with a Savings Plan. First remove the waste, or you promise to pay for the waste for a year. And if you see servers in a Region that you never use, think of a stolen key.',
    points: [['First look: which service, since when', 'cost explorer|by service|look|find|which service|analy|billing|breakdown|identify'], ['Stop what nobody uses', 'stop|delete|unused|nobody uses|remove|turn off|idle|terminat|forgotten|clean'], ['Make it smaller or cheaper', 'smaller|right.?siz|downsiz|cheaper|saving|spot|reserved|lifecycle'], ['A budget with an alarm', 'budget|alarm|alert|anomaly']],
    src: AWS + 'cost-management/latest/userguide/ce-what-is.html',
  },

  // ---------- 3 hard ----------
  {
    id: 'aws-cold-start', level: 3,
    q: 'What is a Lambda cold start, and how do you make it shorter?',
    a: 'When no ready environment is free, Lambda must load my code and run the start part first. That is the cold start. The next request uses the same environment and is fast: a warm start. I keep the package small, and connect outside the handler. If it still hurts, I use SnapStart or provisioned concurrency.',
    pic: { kind: 'time', end: 12, rows: [
      { name: 'Request 1, cold', bars: [[0, 2, 'load code', 'bad'], [2, 5, 'import, connect', 'wait'], [5, 6, 'run', 'good']] },
      { name: 'Request 2, warm', bars: [[7, 8, 'run', 'good']] },
      { name: '2 at one time', bars: [[7.2, 9.2, 'load code', 'bad'], [9.2, 11, 'import', 'wait'], [11, 12, 'run', 'good']] },
      { name: 'Prepared', bars: [[7.2, 8.2, 'run', 'good']] },
    ], steps: [
      { at: 5, say: 'Cold: load the code, import, connect. Only then your handler runs.' },
      { at: 8, say: 'Warm: the environment is still there. Only the handler runs.' },
      { at: 11, say: 'Two requests at one time: the second one needs a new environment.' },
      { at: 12, say: 'Prepared before (provisioned concurrency): no cold start, but you pay for waiting.' },
    ] },
    code: `import os, boto3

# runs one time, in the cold start. Later requests use it again
table = boto3.resource("dynamodb").Table(os.environ["TABLE"])

def handler(event, context):
    # runs for each request: keep it short
    got = table.get_item(Key={"id": event["id"]})
    return got.get("Item")`, lang: 'python',
    trap: 'First measure. AWS says that cold starts are usually under 1 percent of the calls, and you find them as "Init Duration" in the log. Do not pay for prepared environments if no user feels it.',
    points: [['A new environment must start first', '(new|no|ready|fresh|first).{0,24}(environment|container|instance)|load.{0,16}code|initiali[sz]|after (being )?idle|first (request|call|time)|spin'], ['Warm: the environment is used again', 'warm|reus|same environment|used again|stays? alive'], ['Small package, connect outside the handler', 'small|package size|outside (of )?(the |my )?handler|(fewer|reduce|less).{0,24}(packages?|dependencies|code)|lighter|more memory|lazy'], ['SnapStart, provisioned concurrency', 'snapstart|snap start|provisioned|pre.?warm|keep.{0,10}warm|prepared']],
    src: AWS + 'lambda/latest/dg/lambda-runtime-environment.html',
  },
  {
    id: 'aws-multi-az-replica', level: 3,
    q: 'RDS Multi-AZ or read replica: what is the difference?',
    a: 'Multi-AZ is for safety. A standby in another zone has the same data at every moment, and RDS switches to it by itself when the main one fails. A read replica is for speed. It takes read queries away from the main database, but its copy comes a little later. Many systems have both.',
    pic: { kind: 'compare', heads: ['Multi-AZ standby', 'Read replica'], rows: [
      ['Why', 'stay online', 'read faster'],
      ['Copy arrives', 'at once', 'a little later'],
      ['Answers reads', 'no', 'yes'],
      ['Takes over by itself', 'yes', 'no'],
      ['New address in the app', 'no', 'yes'],
    ], say: ['Two different problems: failure and too many reads.', 'Standby: synchronous. Replica: asynchronous.', 'One standby only waits. With two standbys, both can also answer reads.', 'You must promote a replica yourself.', 'After a switch, the old address leads to the new main database.'] },
    trap: 'Neither is a backup. A wrong DELETE is copied too. For that you need automatic backups and point-in-time recovery. Also: a user can save something and not see it yet on a replica.',
    points: [['Multi-AZ: for safety, stays online', '(multi.?az|standby).{0,120}(safe|availab|fail|online|surviv|disaster|up\\b|reliab)|failover'], ['It switches by itself', 'by itself|automatic|failover|switch|takes over'], ['Replica: for more reads', 'replica.{0,90}(read|speed|scal|perform|quer|report)|read (traffic|quer|load)'], ['Replica is a little behind', 'later|behind|\\blag\\b|async|delay|eventual|not (up to date|immediately|at once)|old data|stale']],
    src: AWS + 'AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html',
  },
  {
    id: 'aws-blue-green', level: 3,
    q: 'How do you publish a new version without downtime? Explain rolling, blue/green and canary.',
    a: 'Rolling replaces the old tasks with new ones, step by step. Blue/green starts the complete new version next to the old one, tests it, and then moves all users at once. Going back is fast, because the old one still runs. Canary gives the new version first to a few users and watches the errors.',
    pic: { kind: 'lanes', lanes: ['Users', 'Blue: old version', 'Green: new version'], steps: [
      { put: [['all go to blue'], ['v1', 'v1 too'], []], say: 'Blue is the version that works now.' },
      { put: [['all go to blue'], ['v1', 'v1 too'], ['v2 starts', 'v2 is tested']], say: 'Green starts next to it. Only you can see it, and you test it.' },
      { put: [['+all go to green'], ['v1 waits'], ['+v2', '+v2 too']], say: 'All fine: the load balancer sends the users to green.' },
      { put: [['+back to blue at once'], ['+v1'], ['!v2: too many errors']], say: 'Errors? Blue still runs. One switch, and all is good again.' },
      { put: [['+no downtime', 'canary: first 5 percent'], ['+waits for a way back', 'rolling: one by one'], ['+tested before users']], say: 'Two versions side by side, one switch. The old one is your way back.' },
    ] },
    trap: 'The database is the hard part: both versions use it at the same time. First add the new column, then publish the code, and delete the old column later. Never rename in one step.',
    points: [['Rolling: replace step by step', 'rolling.{0,80}(step|one by one|gradual|replac|few|batch|part|some)|step by step|one by one'], ['Blue/green: two complete versions, one switch', '(blue|green).{0,160}(switch|move|next to|side|two|both|parallel|same time|identical|traffic)'], ['Fast way back', 'back|rollback|roll back|revert|undo'], ['Canary: first a few users', 'canary.{0,80}(few|small|percent|%|some|part|first)|(few|small|percent|%).{0,24}users']],
    src: AWS + 'AmazonECS/latest/developerguide/deployment-type-blue-green.html',
  },
  {
    id: 'aws-high-availability', level: 3,
    q: 'How do you design a web app on AWS that stays online when something fails?',
    a: 'I look for every part that exists only once. The app runs in two or more zones behind a load balancer, and auto scaling replaces a dead copy. The database is Multi-AZ. Sessions and files are not on the servers, but in Redis and S3. And I test it: I stop one part and look.',
    pic: live(ZONES,
      `.s{max-width:520px;margin:auto}.lb{margin-bottom:9px;font-weight:700}.p{display:grid;gap:7px}.p>b:first-child{margin:0}.dn{display:none}.s .us{margin-top:10px;font-weight:700;text-align:center}`,
      [
        ['Only one', 'One zone, one app, one database: each one can stop everything.', '.zb{display:none}.two{grid-template-columns:minmax(0,1fr)}'],
        ['It fails', 'The zone fails. Nobody gets an answer.', FAIL + '.zb{display:none}.two{grid-template-columns:minmax(0,1fr)}.us .both{display:none}.us{color:var(--bad)}'],
        ['All parts twice', 'Two zones: the app two times, and a standby database.', '.za,.zb{border-color:var(--good)}.za .ap{border-color:var(--good);background:var(--good-wash)}'],
        ['Zone a fails', 'The load balancer uses zone b. The standby becomes the main database.', FAIL + '.us .one{display:none}.zb,.zb .t{border-color:var(--good);background:var(--good-wash)}.us{color:var(--good)}'],
      ]),
    trap: 'More copies do not help if all of them need one thing. Look for the hidden single part: one NAT gateway, one Redis, one payment service. And ask first how much downtime the business can accept.',
    points: [['App in two or more zones', '(two|2|three|several|multiple|many|more than one|different|across|all).{0,20}(zones?|azs?|availability|data ?cent)|multi.?az'], ['Load balancer and auto scaling', 'load balanc|auto.?scal|health check|\\balb\\b'], ['Database with a standby', '(database|\\bdb\\b|rds).{0,50}(multi|standby|replica|copy|two|second)|standby|multi.?az|failover'], ['No data on the servers', 'stateless|sessions?|(not|no|never).{0,30}(on|in) the (servers?|instances?|containers?)|redis|elasticache']],
    src: AWS + 'wellarchitected/latest/reliability-pillar/rel_fault_isolation_multiaz_region_system.html',
  },
  {
    id: 'aws-lambda-db', level: 3,
    q: 'Your Lambda functions use PostgreSQL. With many users you get "too many connections". Why, and what do you do?',
    a: 'Each Lambda environment handles one request at a time and opens its own database connection. With 500 requests at once there are 500 connections, and PostgreSQL has a limit. I put RDS Proxy between them: it shares a few connections. I also connect outside the handler and limit how many copies run at once.',
    pic: { kind: 'lanes', lanes: ['Lambda copies', 'RDS Proxy', 'PostgreSQL: max 3'], steps: [
      { put: [['copy 1', 'copy 2'], [], ['connection 1', 'connection 2']], say: 'Each copy of the function opens its own connection.' },
      { put: [['copy 1', 'copy 2', 'copy 3', '!copy 4: error', '!copy 5: error'], ['no proxy'], ['connection 1', 'connection 2', 'connection 3']], say: 'More users, more copies. The database is full: too many connections.' },
      { put: [['copy 1', 'copy 2', 'copy 3', 'copy 4', 'copy 5'], ['5 come in'], ['connection 1', 'connection 2']], say: 'The proxy takes all of them, and uses a few connections.' },
      { put: [['+copy 1', '+copy 2', '+copy 3', '+copy 4', '+copy 5'], ['+many in, few out', '+who waits: a queue'], ['+connection 1', '+connection 2']], say: 'Many copies, few connections: the proxy shares them. (Example numbers.)' },
    ] },
    code: `# never more than 20 copies at one time
aws lambda put-function-concurrency \\
  --function-name orders-api \\
  --reserved-concurrent-executions 20

# the app connects to the proxy, not to the database
aws lambda update-function-configuration \\
  --function-name orders-api \\
  --environment "Variables={DB_HOST=$PROXY_HOST}"`, lang: 'bash',
    trap: 'A connection pool inside the function does not help: each copy has its own pool. And the proxy does not make slow queries fast. A long transaction still blocks its connection.',
    points: [['Each copy opens its own connection', '(each|every|own|one|per).{0,60}connection|connection (per|for each)'], ['The database has a limit', 'limit|maximum|\\bmax|run out|exhaust|too many|full'], ['RDS Proxy shares connections', 'proxy|pgbouncer|shares?|pool'], ['Limit how many run at once', 'concurren|limit.{0,30}(copies|lambda|functions|run)|queue|\\bsqs\\b|outside (of )?(the |my )?handler|reus']],
    src: AWS + 'lambda/latest/dg/services-rds.html',
  },
  {
    id: 'aws-private-s3-vpc', level: 3,
    q: 'An app in a private subnet reads many files from S3. It works, but the NAT cost is high. What do you change?',
    a: 'Now the traffic goes through the NAT gateway, and I pay for every gigabyte. I add a gateway endpoint for S3 to the VPC and to the route table of the private subnet. Then the traffic goes straight to S3 and stays in the AWS network. This endpoint has no extra cost, and the code does not change.',
    pic: { kind: 'lanes', lanes: ['Private subnet', 'Way out', 'Target'], steps: [
      { put: [['app: get 1000 files'], ['NAT gateway', 'S3 gateway endpoint'], ['S3 bucket', 'other websites']], say: 'A private subnet has no direct way out.' },
      { put: [['app waits'], ['!NAT: pay for each GB', 'S3 gateway endpoint'], ['S3 bucket', 'other websites']], say: 'Today everything goes through NAT, also the files from S3.' },
      { put: [['app waits'], ['NAT gateway', '+S3 gateway endpoint'], ['S3 bucket', 'other websites']], say: 'A new line in the route table: S3 goes to the endpoint.' },
      { put: [['+1000 files'], ['+S3: endpoint, no fee', 'the rest: NAT gateway'], ['+S3 bucket', 'other websites']], say: 'S3 through the endpoint: private, no extra cost. NAT only for the rest.' },
    ] },
    code: `aws ec2 create-vpc-endpoint \\
  --vpc-id "$VPC_ID" \\
  --vpc-endpoint-type Gateway \\
  --service-name com.amazonaws.ap-south-1.s3 \\
  --route-table-ids "$PRIVATE_ROUTE_TABLE"`, lang: 'bash',
    trap: 'Gateway endpoints exist only for S3 and DynamoDB. Other services, such as Secrets Manager, need an interface endpoint, which costs money. The app still needs an IAM role: a way in the network is not a right.',
    points: [['NAT costs for each gigabyte', '\\bnat\\b'], ['A gateway endpoint for S3', 'endpoint'], ['A line in the route table', 'rout'], ['Stays in the AWS network, no extra cost', 'no (extra |additional )?(cost|charge|fee)|free|aws network|private(ly)?\\b|straight|not (go )?(over|through) the (public )?internet|does not leave']],
    src: AWS + 'vpc/latest/privatelink/vpc-endpoints-s3.html',
  },
  {
    id: 'aws-kubernetes-or-ecs', level: 3,
    q: 'Kubernetes or ECS: how do you decide?',
    a: 'Both run containers, restart them and scale them. ECS is an AWS service, simple, and fits well with IAM and the load balancer. Kubernetes, on AWS called EKS, is open source and runs in every cloud, but it is more to learn and to look after. For a small team I take ECS with Fargate.',
    pic: { kind: 'choose', asks: [['Must it also run outside AWS?', 'yes', 'EKS (Kubernetes)', 'the same in every cloud'], ['Do you need Kubernetes tools?', 'yes', 'EKS (Kubernetes)', 'Helm, Argo CD, operators'], ['Does a team look after the platform?', 'no', 'ECS + Fargate', 'small team, less work']], last: ['Both are fine', 'take what the team knows'], steps: [
      { way: [], say: 'Both run containers. Ask what you need and who looks after it.' },
      { way: ['yes'], tone: 'good', say: 'Your customers run it in their own cloud: Kubernetes.' },
      { way: ['no', 'yes'], tone: 'good', say: 'You need tools that are made for Kubernetes: EKS.' },
      { way: ['no', 'no', 'no'], tone: 'good', say: 'A small team with some services on AWS: ECS.' },
      { way: 'all', tone: 'good', say: 'Other clouds or its tools: Kubernetes. Small team on AWS: ECS.' },
    ] },
    trap: 'Do not say "Kubernetes, because everybody uses it". Say the price in work: updates of the cluster, more parts to understand. But learn its words, pod, deployment, service: many job offers ask for them.',
    points: [['Both run and restart containers', 'both|containers?|orchestrat'], ['ECS: simple, made for AWS', 'ecs.{0,100}(simpl|eas|aws|less|small|quick|integrat)'], ['Kubernetes: every cloud, open source', '(kubernetes|eks|k8s).{0,120}(every|any|open|portab|multi|other|different|standard|cloud)'], ['Kubernetes is more work', 'more (work|to learn|complex|difficult|knowledge|effort)|complex|harder|steep|overhead|platform team|small team|look after|maintain']],
    src: AWS + 'decision-guides/latest/decision-guides/choosing-aws-container-service.html',
  },
  {
    id: 'aws-design-rag', level: 3,
    q: 'Design a RAG app on AWS: users ask questions about the documents of a company.',
    a: 'There are two ways. Loading: a file comes to S3, a message goes to a queue, and a worker cuts it, makes embeddings and saves them in a vector store. Asking: the API checks the login, finds the pieces this user may see, and sends them to a model on Bedrock, which answers with sources.',
    pic: live(
      way(1, 'Loading, in the background', [['S3', 'new file'], ['SQS', 'waits'], ['Worker', 'cut, embed'], ['Vectors', 'text + rights']])
      + way(2, 'Asking, while the user waits', [['API', 'login'], ['Vectors', 'only allowed'], ['Bedrock', 'model'], ['Answer', 'with sources']])
      + `<div class="w k3"><b>For all parts</b><div class="ch al"><div class="t">IAM roles, no keys</div><div class="t">CloudWatch: time, tokens, errors</div><div class="t">Test questions</div></div></div>`,
      `.w{margin-bottom:11px}.w>b{display:block;margin-bottom:5px}.ch{display:flex;align-items:stretch;gap:5px}.ch .t{flex:1 1 0;padding:5px 3px}.k1 .t{border-color:var(--wait);background:var(--wait-wash)}.k2 .t{border-color:var(--now);background:var(--now-wash)}.k3 .t{border-color:var(--good);background:var(--good-wash)}i{align-self:center;font-style:normal;font-weight:700}@container stage (max-width:460px){.ch:not(.al){display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:4px}.ch:not(.al) i:nth-of-type(2){display:none}.al{flex-wrap:wrap}.al .t{flex:1 1 40%}}`,
      [
        ['Loading', 'A new file is cut, turned into numbers, and saved. Nobody waits for it.'],
        ['Asking', 'Find the right pieces, give them to the model, answer with sources.'],
        ['All', 'Two ways, one vector store. Rights, costs and quality from the first day.'],
      ]),
    trap: 'Filter by the rights of the user in the search, before the model sees the text. A line in the prompt such as "do not show secret files" is not protection. The fast way: Bedrock Knowledge Bases does the loading and the search.',
    points: [['Files in S3, a worker in the background', '\\bs3\\b.{0,160}(worker|queue|sqs|lambda|background|chunk|cut|knowledge base)|knowledge base'], ['Cut, embed, save in a vector store', 'embed|vector|pgvector|opensearch'], ['Search, then a model on Bedrock', 'bedrock|model|\\bllm\\b|claude'], ['Only what the user may see', '(user|he|she|they).{0,20}(may|can|is allowed|are allowed)|permission|rights|access|filter|tenant|authoriz|login']],
    src: AWS + 'bedrock/latest/userguide/knowledge-base.html',
  },
  {
    id: 'aws-site-down', level: 3,
    q: 'Your site on AWS is down. Users see 502 or 503. What do you do first?',
    a: 'First I help the users, then I look for the cause. I ask what changed. If we just published, I go back to the old version. If not, I check the targets of the load balancer, then the logs, then the database. I tell the team what I see. Later we write down the cause and fix it.',
    pic: { kind: 'choose', asks: [['Did you publish just now?', 'yes', 'Go back', 'old version first, reasons later'], ['Do the targets fail the health check?', 'yes', 'App logs', 'crash, memory, port, firewall'], ['Is the database full or slow?', 'yes', 'Database', 'connections, disk, slow queries']], last: ['Look outside', 'AWS Health, DNS, certificate, other APIs'], steps: [
      { way: [], say: 'An alarm rings. Say in the team: I look at it.' },
      { way: ['yes'], tone: 'good', say: 'The last change is the first suspect. Go back now.' },
      { way: ['no', 'yes'], tone: 'good', say: 'The servers do not answer: the log tells why.' },
      { way: ['no', 'no', 'yes'], tone: 'good', say: 'The app lives, but waits for the database.' },
      { way: ['no', 'no', 'no'], tone: 'good', say: 'All yours is fine: look at AWS and at others.' },
      { way: 'all', tone: 'good', say: 'Help first, cause later: last change, targets, database, outside.' },
    ] },
    code: `# which servers are healthy, and why not?
aws elbv2 describe-target-health --target-group-arn "$TG" \\
  --query "TargetHealthDescriptions[].TargetHealth"

# what did ECS do in the last minutes?
aws ecs describe-services --cluster prod --services shop-api \\
  --query "services[0].events[:5].message"

# go back to the version that worked
aws ecs update-service --cluster prod --service shop-api \\
  --task-definition shop-api:41`, lang: 'bash',
    trap: '502: the app gave a broken answer or closed the connection. 503: often no healthy target. 504: the app was too slow. Say this difference, it shows that you have done it before.',
    points: [['First help the users: go back', 'roll.?back|go back|old version|previous version|revert|restore|undo'], ['Ask what changed', 'chang|deploy|publish|release'], ['Look at health check and logs', '\\blogs?\\b|health|target|cloudwatch|metric'], ['Tell the team, write it down later', 'tell|inform|communicat|status page|team|post.?mortem|write down|root cause|document']],
    src: AWS + 'elasticloadbalancing/latest/application/load-balancer-troubleshooting.html',
  },
  {
    id: 'aws-disaster-recovery', level: 3,
    q: 'What are RPO and RTO? Which plans are there if a whole Region is lost?',
    a: 'RPO is how much data we may lose, for example five minutes. RTO is how long we may be offline. From cheap to expensive there are four plans: backup and restore, pilot light, warm standby, and active in two Regions. The business says the two numbers, and I choose the cheapest plan that fits.',
    pic: { kind: 'time', end: 14, rows: [
      { name: 'Backup, restore', bars: [[0, 3, 'works', 'good'], [3, 12, 'offline: build all, load the backup', 'bad'], [12, 14, 'works', 'good']] },
      { name: 'Pilot light', bars: [[0, 3, 'works', 'good'], [3, 8, 'offline: start the app', 'bad'], [8, 14, 'works', 'good']] },
      { name: 'Warm standby', bars: [[0, 3, 'works', 'good'], [3, 5, 'grow', 'wait'], [5, 14, 'works', 'good']] },
      { name: 'Two active', bars: [[0, 14, 'works in the other Region', 'good']] },
    ], marks: [[3, 'Region lost', 'bad']], steps: [
      { at: 3, say: 'RPO looks back: how old is the last copy of the data?' },
      { at: 5, say: 'RTO looks forward: how long are we offline?' },
      { at: 8, say: 'Pilot light: the data is there. You must start the app.' },
      { at: 12, say: 'Backup only: you build everything again. Slow, but cheap.' },
      { at: 14, say: 'From top to bottom: shorter offline, higher cost. (Example lengths.)' },
    ] },
    trap: 'A backup that nobody has ever restored is only a hope. Practise it. And Multi-AZ is not a plan for this: it protects against a lost zone, not a lost Region or a wrong DELETE.',
    points: [['RPO: how much data may be lost', 'rpo.{0,80}(data|lose|loss|lost)|recovery point'], ['RTO: how long offline', 'rto.{0,80}(long|time|offline|down|back|recover|hours|minutes)|recovery time'], ['Four plans, cheap to expensive', 'pilot light|warm standby|backup and restore|active.{0,20}(two|active|both|region)|multi.?(site|region)'], ['The business decides', 'business|cost|cheap|expensive|budget|depend|requirement']],
    src: AWS + 'whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html',
  },
  {
    id: 'aws-secret-leaked', level: 3,
    q: 'You pushed an AWS access key to GitHub by mistake. What do you do?',
    a: 'I act at once and tell the team. First I make the key useless: I turn it off, and give the app a new one or, better, a role. Then I look in CloudTrail and in the bill what was done with it. Deleting the commit is not enough, because bots copy keys in minutes.',
    pic: { kind: 'flow', boxes: [['Turn the key off', 'the app gets a new one, or a role'], ['Tell the team', 'now, not tomorrow'], ['Look', 'CloudTrail, bill, new users, all Regions'], ['Delete', 'the key, and what the thief made'], ['Never again', 'roles, OIDC, secret scan']], steps: [
      { at: 0, tone: 'bad', say: 'The key is public. First make it useless.' },
      { at: 1, say: 'Tell the team lead. Hiding it makes it much worse.' },
      { at: 2, say: 'What did the key do? Look in all Regions, also for new users.' },
      { at: 3, say: 'Delete the old key and everything that you did not make.' },
      { at: [0, 1, 2, 3, 4], tone: 'good', say: 'Key off, tell, look, delete, prevent. Cleaning Git comes last.' },
    ] },
    code: `# 1. off, at once. You can turn it on again if you must
aws iam update-access-key --user-name deploy \\
  --access-key-id "$OLD_KEY_ID" --status Inactive

# 2. what did it do?
aws cloudtrail lookup-events --lookup-attributes \\
  AttributeKey=AccessKeyId,AttributeValue="$OLD_KEY_ID"

# 3. all works without it: delete it
aws iam delete-access-key --user-name deploy \\
  --access-key-id "$OLD_KEY_ID"`, lang: 'bash',
    trap: 'A private repository is not an excuse: many people and tools can read it. And a new commit without the key does not remove the old one. It is still in the history.',
    points: [['Make the key useless first', '(turn|switch).{0,24}off|deactivat|disabl|revok|rotat|inactive|useless|invalidate|delete the (access )?key'], ['Tell the team', 'tell|inform|report|team|security|notify'], ['Look what was done with it', 'cloudtrail|\\bbill|what was done|audit|activity|check.{0,24}(used|usage|log)|\\blogs?\\b|suspicious|unknown'], ['Deleting the commit is not enough', '(commit|history|git).{0,50}(not enough|still|copy|bots|not help|useless)|not enough|bots|history']],
    src: 'https://docs.github.com/en/code-security/tutorials/remediate-leaked-secrets/remediating-a-leaked-secret',
  },
];
