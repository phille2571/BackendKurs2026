# Week 04

<!-- Your own reflection on the week, in English, about one A4 page. The points for the week are under "Weekly report"
on the week page in Canvas, and README.md in this folder tells you how to write it. Write your text below this comment;
pictures go in report/img/. -->

Without using 'await' the route answered with {} and a status 200. When we do not use a 'await' the route does not wait for the actual rows, therefore we get a status 200 since it is not considered a crash, but we also get empty curly bracelets with no data. 

Assignment 1 - Progress so far

This week I started working on A1 and got the fundamentals in place. I set up the database via Mariadb in the terminal. I filled it with data, 2 suppliers with its attributes and five different products, so that we have values to test and work with. 

I also got the .env.example in place so that it is clear which different settings is needed without having to share the real password. The pool is created in my db.js-file. In my queries.js file I have put my different functions such as getProduct(), getSuppliers, addProduct etc. 

Next week I will continue with the rest of the assignment. I will fix the terminal program, with help of @dwebb/tui and Express API and the other functions that needs to be in place. 

My TIL of the week: I learnt the weight of making sure that fragile info is stored safe and unavailable for others to reach. 