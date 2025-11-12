async function fetchData() {
    try{
        const response = await fetch (`https://jsonplaceholder.typicode.com/posts`)
        const data = await response.json();
        console.log(`Data`, data);
        see = document.getElementById('container')
        data.forEach(element => {
            time = document.createElement('ul')
            time.style.backgroundColor = 'red'
            time.style.padding = '10px'
            time.style.margin = '10px'
            time.style.borderRadius = '10px'

            time.innerHTML = `<li>${element.id} </li> <li>${element.title}</li> <li> ${element.body}</li>`

        });  
        
    } catch (error) {
        console.error('Error:', error);
    }       

    } 


    const lime = document.querySelector('.btn')
    lime.addEventListener('click', fetchData)