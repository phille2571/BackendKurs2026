# Week 02

<!-- Your own reflection on the week, in English, about one A4 page. The points for the week are under "Weekly report"
on the week page in Canvas, and README.md in this folder tells you how to write it. Write your text below this comment;
pictures go in report/img/. -->

Express saves a lot of code that you have to write since it writes the generic part of the code for you automatically. When the project expands normally you would have a lot of code for the different kind of routes, but Express fixes that and helps keep your codebase cleaner and easier to maintain. 

I use a route parameter when the value points out a specific resource, a example /users/:id (req.params.id). I use query string when I want to filter or sort something, an example for this is /users?role=admin (req.query). By putting all the routes in its own files we keep app.js clean and makes maintaining and exapnding the code easier. 

A health route is for example a simple endpoint that answers with status 200 and often something like { status: "ok" } when the app is up and running. In real life it is often used by systems to make sure that the app is alive. 

Testing values that change over time for example id:s can not test the exact value. You have to test that the value has right type and shape. For example that the value is a number or matches a pattern. An example is using expect.any(Number) if the value is supposed to return a value. 

My tests failed many times this week but by reading the output in the terminal and trying back and forth I eventually managed to fix the things that went wrong in the code and got the tests working fine. 

My TIL for the week: I learned that Express does not replace Node:s http-modul but builds on it. When I wrote my first server with Express and compared it with the code from last week I realised that the code does the same thing only with about a third of the code. This points out the importance of Express and how it makes writing servers easier.