# Week 03

<!-- Your own reflection on the week, in English, about one A4 page. The points for the week are under "Weekly report"
on the week page in Canvas, and README.md in this folder tells you how to write it. Write your text below this comment;
pictures go in report/img/. -->

The installation of MariaDB went pretty smoothly by following the instructions on GitLab. I have worked a bit with databases before but I have never connected to it, created user straight from the terminal. It felt efficient and kind of nice to work with it that way. Im excited to get going with MariaDB more when I continue the tasks for this week and later in the assignments. 

Foreign key hinders me from deleting rows that other references to, which helps keeping the data consequent. An UPDATE or DELETE without a WHERE affects all rows in the table. 

With tables and data in the same file the database can get recreated the same way whenever you would like. 

Row 2 came before row 3 because the asynchronous operation just get started, and the callback runs first when it is done ande de synchronous code have run all code. If you forget 'await' you get a 'Promise' instead of the result. 

Without the ? the 0 OR 1=1 became a part of the SQL-query, in which the term always became true and all rows matched (SQL-injection). With a ? the whole input was treated as a value and could not change the logic of the question. 

With SQL in a separate module the commands handles in- and output while the module handles the database, which makes the code easier to maintain and reuse. 

My TIL for the week: A users input should never be pasted dircet into a SQL-string, rather let it pass separately using placeholders. 