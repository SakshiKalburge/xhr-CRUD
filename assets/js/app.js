const cl = console.log;

const postForm1 = document.getElementById('postForm1')
const title = document.getElementById('title')
const body = document.getElementById('body')
const userId = document.getElementById('userId')
const blogsContainer = document.getElementById('blogsContainer')
const postsubmit = document.getElementById('postsubmit')
const updatesubmit = document.getElementById('updatesubmit')
const spinner = document.getElementById('spinner')

let BASE_URL = 'https://jsonplaceholder.typicode.com'

let POST_URL = `${BASE_URL}/posts`

const snackBar = ((msg, icon)=>{
    Swal.fire({
        title : msg,
        icon : icon,
        timer : 2500
    })

})

const templating1 = (arr) =>{
    let result = '';
    arr.forEach((ele =>{
        result +=   `<div class="col-md-4 mt-5">
                    <div class="card h-100" id="${ele.id}">
                        <div class="card-header">
                            <h2 class="m-0">${ele.title}</h2>                                             
                        </div>
                        <div class="card-body">
                            <p class="m-0">${ele.body}</p>
                        </div>
                        <div class="card-footer d-flex justify-content-between">
                            <button onclick="onEdit(this)" class="btn btn-sm btn-outline-success">Edit</button>
                            <button onclick="onRemove(this)"  class="btn btn-sm btn-outline-danger">Remove</button>
                        </div>
                    </div>                  
                </div>`
    }));

    blogsContainer.innerHTML = result;


}


const fetchposts = () =>{
    
    let xhr = new XMLHttpRequest();


xhr.open('GET', POST_URL, true)


 xhr.send(null)


xhr.onload = function(){
    
    if(xhr.status === 200 && xhr.status <= 299){
        
        let data = JSON.parse(xhr.response)
        cl(data)
        templating1(data)                                  
    }else{
        
        console.error(xhr.status)
        console.error(xhr.statusText)
    }
}
xhr.onerror = () =>{
    
    cl(`Network error`)
    
}
}
fetchposts()

const onPostsubmit = (eve) =>{
    
    eve.preventDefault()

    let postObj = {
        title: title.value,
        body: body.value,
        userId: userId.value
    }
    cl(postObj)

        
        let xhr = new XMLHttpRequest();

        
        xhr.open('POST', POST_URL)
        

        
       xhr.send(JSON.stringify(postObj))


        
        xhr.onload = function(){
            if(xhr.status >= 200 && xhr.status <= 299){
                postForm1.reset()
                cl(xhr.responseText)
                let res = JSON.parse(xhr.response)

                let col = document.createElement('div')
                col.classList ='col-md-4 mt-5'
                col.innerHTML = `<div class="card h-100" id="${res.id}">
                        <div class="card-header">
                            <h2 class="m-0">${postObj.title}</h2>
                        </div>
                        <div class="card-body">
                            <p class="m-0">${postObj.body}</p>
                        </div>
                        <div class="card-footer d-flex justify-content-between">
                            <button onclick="onEdit(this)" class="btn btn-sm btn-outline-success">Edit</button>
                            <button onclick="onRemove(this)" class="btn btn-sm btn-outline-danger">Remove</button>
                        </div>
                    </div>`
            blogsContainer.append(col)
            snackBar('New post is created successfully!!', 'success')
                
            }else{
                cl(`Error`)
                snackBar('something went wrong while creating the post!', 'error')
            }
        }
        xhr.onerror = function(){
        cl(`Network error`)
       
      
    }
}

const onEdit = (ele) => {
    cl(ele)
    let EDIT_Id = ele.closest('.card').id
    localStorage.setItem("EDIT_Id", EDIT_Id)
    let EDIT_URL = `${BASE_URL}/posts/${EDIT_Id}`
    
    spinner.classList.remove('d-none')

    cl(EDIT_URL)
                                                                             
    let xhr = new XMLHttpRequest();

     xhr.open('GET', EDIT_URL, true)

     xhr.send(null)


     xhr.onload = function(){
        spinner.classList.add('d-none')
        
        if(xhr.status >= 200 && xhr.status <= 299){
            let obj = JSON.parse(xhr.response)
            cl(obj)
            title.value = obj.title;
            body.value = obj.body;
            userId.value = obj.userId;

            postsubmit.classList.add('d-none')
            updatesubmit.classList.remove('d-none')
        }else{
            cl(` Network Error`)
        }
     }
     xhr.onerror = function(){
        spinner.classList.add('d-none')
        cl(`Network error`)
        
     }
}


const onUpdate = () =>{
    //updateId == EditId
    let UPDATED_ID = localStorage.getItem("EDIT_Id")
    let UPDATED_URL = `${BASE_URL}/posts/${UPDATED_ID}`
    
    let updatedObj ={
        title: title.value,
        body: body.value,
        userId: userId.value,
        id: UPDATED_ID
    }
    cl(updatedObj)
                                                                                
    let xhr = new XMLHttpRequest();
    xhr.open('PATCH', UPDATED_URL)
           
    xhr.send(JSON.stringify(updatedObj))
    xhr.onload = function (){
        if(xhr.status >= 200 && xhr.status <= 299){
            let res = xhr.response
            postsubmit.classList.remove('d-none')
            updatesubmit.classList.add('d-none')

            let card = document.getElementById(UPDATED_ID).children
            card[0].innerHTML = `<h2 class="m-0">${updatedObj.title}</h2>`
            card[1].innerHTML = `<p class="m-0">${updatedObj.body}</p>`
        }else{
            cl(`Error`)
        }
    }
}



const onRemove = () =>{
    
    let getConfirm = confirm(`Are you sure, you want to remove this post?`)
    cl(getConfirm)
    Swal.fire({
        title : 'Do you Want to remove post?',
        showCancelButton: true,
        confirmButtonText: "Remove",

    }).then((res) => {
        cl(res)
    })
    if(result.isConfirmed){
        
        let REMOVEId = ele.closest('.card').id

        let REMOVE_URL  = `${BASE_URL}/POSTS${REMOVEId}`

        let xhr = new XMLHttpRequest();                                                            

        xhr.open('DELETE', REMOVE_URL)
        xhr.send(null)

        xhr.onload = function (){
            
            if(xhr.status >= 200 && xhr.status <= 299){
                ele.closest('.col-md-4').remove()
                snackBar('The post is removed successfully!!', 'success')
            }else{
                cl(`Error`)
            }
        }
    }
    xhr.onerror = function(){
        cl(`Network error`)
        
    }
}




postForm1.addEventListener('submit', onPostsubmit)                                          
updatesubmit.addEventListener('click', onUpdate)





