console.log('hello js')
const lessonPost = ()=>{
    const url = "https://openapi.programming-hero.com/api/levels/all";
    fetch(url)
    .then(res=>res.json())
    .then(data=>lessonDisplay(data.data))
    }

     const lessonLebel =(lebels)=>{
        fetch(`https://openapi.programming-hero.com/api/level/${lebels}`)
        .then(res=>res.json())
        .then(data=>lebelDisplay(data.data))
     }

     const lebelDisplay =(words)=>{
        const wordContainer = document.getElementById('word-container')
        wordContainer.innerHTML="";
        for(const word of words){
            const cardDiv = document.createElement('div')
            cardDiv.innerHTML = `
            <div class="bg-white text-center rounded-xl shadow-lg py-10 px-5 space-y-4 ">

         <h1 class"font-bold text-2xl">${(word.word)?word.word :"No word detected"}</h1>
          <p>meaning/pronuncition</p>
            <p>${word.meaning?word.meaning:"No meaning"} / ${word.pronunciation?word.pronunciation:"NO meanign"}</p>
           
        
        <div class="flex justify-between items-center">
            <button class="bg-gray-400 cursor-pointer hover:bg-gray-600 rounded"><i class="fa-solid fa-circle-info"></i></button>
            <button class="bg-gray-400 rounded"><i class="fa-solid fa-volume-high"></i></button>
            
        </div>
       </div> `
        wordContainer.appendChild(cardDiv)
        }
     }


lessonPost()
const lessonDisplay =(lessons)=>{
    //console.log(lessons)
    const lessonContainer = document.getElementById('lesson-container')
    lessonContainer.innerHTML="";
    for(const lesson of lessons){
        //console.log(lesson)
        const btnDiv = document.createElement('div')
        btnDiv.innerHTML = `
         <button onclick="lessonLebel( ${lesson.level_no})" class="bg-white font-bold px-1 py-2 rounded text-blue-600 border-1 border-blue-600 hover:bg-gray-500 hover:text-white" >lesson - ${lesson.level_no}</button>

        `
        lessonContainer.appendChild(btnDiv)
    }
}