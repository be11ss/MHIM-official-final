var question1 = $('.question1');
var question2 = $('.question2');
var question3 = $('.question3');
var mhimanswers = $('.mhimanswers');
var kingMhim = $('.king-mhim');
var kingMhimtea = $('.king-mhim-tea');
var kingMhimpointing = $('.king-mhim-pointing');                    
var imgcontainer = $('.cardcontainer');

question1.on("click", answerQuestion1); 
question2.on("click", answerQuestion2);
question3.on("click", answerQuestion3);
  //event listener

function answerQuestion1() {
  event.preventDefault(); // Prevents default action
  mhimanswers.text("People who identify as being two or more races (24.9%) are most likely to report any mental illness within the past year than any other race/ethnic group, followed by American Indian/Alaska Natives (22.7%), white (19%), and black (16.8%).");
  kingMhim.addClass('none');
  kingMhimtea.addClass('none');
  kingMhimpointing.removeClass('none');
}

function answerQuestion2() {
  event.preventDefault(); // Prevents default action
  mhimanswers.text("By bringing more awareness to mental health, the cultural stigma and stereotype will hopefully fade way. With this, more minority youth will be exposed to options for help. It also helps healthcare companies realize that most minority families can not afford or have access to mental health healthcare, getting them to provide more. ");
  kingMhimtea.addClass('none');
  kingMhimpointing.addClass('none');
  kingMhim.removeClass('none');
}

function answerQuestion3() {
  event.preventDefault(); // Prevents default action
  mhimanswers.text("There are multiple ways you can help. Firstly, educate yourself on this matter if it is unknown to you. By looking through this website, you are already one step ahead. You can look through our info page and some of the resources on our resource page to further learn about mental health in minorities. Advocating in ways like protesting and petitions can bring awareness to major authorities so they may change the current conditions on how minorities can get help for mental health.");
  kingMhim.addClass('none');
  kingMhimpointing.addClass('pointing');
  kingMhimtea.removeClass('none');
}
