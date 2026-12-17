# Week 05

<!-- Your own reflection on the week, in English, about one A4 page. The points for the week are under "Weekly report"
on the week page in Canvas, and README.md in this folder tells you how to write it. Write your text below this comment;
pictures go in report/img/. -->

This week I have mainly been focusing on completing A1. Which I would say went pretty smooth, most of the time at least. I used the prevoius practice tasks as help which helped make the experience smoother. Since I have written similar code in these tasks that was needed throughout A1 the coding experience did not exactly feel overwhelming as it can be sometimes. To have seen/written similar code before led to an easier or at least more easy-going experience when writing A1.

PUT or PATCH?

PUT replaces the whole movie with a new one while PATCH just replaces a or some parts of the current movie, such as the rating or title for example. In a PUT request you have to send all the attribute in order to replace the existing movie. In PATCH you only send the attributes that you want to replace. 

The database tells us how many rows that was found, in 'affectedRows'. If the answer is 0 then that means that there was no movie with that id, and the API answers with 404 Not found. 

400 Bad Request: 
- The data that was sent was wrong
- The clients fault

404 Not Found:
- What you are looking for do not exist
- Most of the times clients fault

500 Internal Server Error:
- Something crashed on the server 
- The servers fault 

My TIL of the week: I would say I have gotten a much better understanding of the different status codes and when to use which. Before this course I knew that there was a lot of different codes but did not really have the understanding of when to use which. 