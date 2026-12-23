# Week 06

<!-- Your own reflection on the week, in English, about one A4 page. The points for the week are under "Weekly report"
on the week page in Canvas, and README.md in this folder tells you how to write it. Write your text below this comment;
pictures go in report/img/. -->

Bcrypt is only one-way and slow, so that for example a stolen database does not reveal passwords. The salt helps stop rainbow table attacks and gives even identical passwords differerent hashes. 

Everybody can decode and read a JWTs payload and header since they are not encrypted. It cannot be changed without a secret since the signature is calculated from the header and payload.

404 helps hiding that a certain row exists. 403 would confirm that theb id would belong to someone else instead than the person whom mtached the id. And the user id is read from the verified token, not the body since a client could put any id in the body which could mess things up. 

Probably SQL injection since that is maybe the attack I am most familiar with. SQL injection: for example when an attacker puts SQL queries in a input field. An example can be something like this: ' OR '1'='1 to that way change what the query does. In A1 and weekly practices we stop sql injection with parameterized queries (?) called placeholders. This way input is always treated as data and not SQL queries. 

My TIL for the week: 
That the payload in a JWT is not encrypted, which means that anyone having the token could read it. The signature does more or less only stop it from being changed, which shows I should not put secrets into it. 