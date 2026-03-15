function includePopupHtml(){
    let html='<div id="vis-popup"> <span id="close"onclick="closePopUP()"> <img id="npop" src="LIGHTBOX/images/hd-red-square-close-x-button-icon-transparent-background-701751695038842smjnuhymfc.png"></span> <img id="main"src="img/2025s-Top-7-Image-to-Text-Converters-1536x864.webp" > </div>'
    let popdiv=document.createElement("div");
    popdiv.innerHTML=html;
    document.body.insertBefore(popdiv,document.body.firstChild)
}
let img;
function imagePopupInit(target){
    img=document.getElementsByClassName(target);
    console.log(img);
    for(var i=0;i<img.length;i++){
        img[i].style.cursor='pointer';
        img[i].addEventListener("click",function(){
            document.getElementById("main").src=this.src;
            document.getElementById("vis-popup").style.display='block';
        })
    }
    includePopupHtml();
}
function closePopUp(){
    document.getElementById("main").src="";
    document.getElementById("vis-popup").style.display='none';
}