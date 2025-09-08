console.log("This is my project6.js")

// Utility function to get DOM element from string
function getElementfromString(string){
    let div = document.createElement('div');
    div.innerHTML = string;
    return div.firstElementChild;
}

// Initialize  the number of parameters
let addedParamCount = 0;

// Hide the parameters box initially
let parametersBox = document.getElementById('parametersBox');
parametersBox.style.display = 'none';

// If the user clicks on params radio, hide the JSON box
let paramsRadio = document.getElementById('paramsRadio')
paramsRadio.addEventListener('click', () => {
    document.getElementById('requestJsonBox').style.display = 'none';
    document.getElementById('parametersBox').style.display = 'block';
})

// If the user clicks on json radio, hide the params box
let jsonRadio = document.getElementById('jsonRadio')
jsonRadio.addEventListener('click', () => {
    document.getElementById('requestJsonBox').style.display = 'block';
    document.getElementById('parametersBox').style.display = 'none';
})

// If the user clicks on + button add more parameters
let addParam = document.getElementById('addParam')
addParam.addEventListener('click', ()=>{
    let params = document.getElementById('params');
    let string = `  
        <div class="form-row my-2">
            <label for="url" class="col-sm-2 col-form-label">Parameter ${addedParamCount + 2}</label>
            <div class="col-md-4">
                <input type="text" class="form-control" id="parameterKey${addedParamCount + 2}" placeholder="Enter Parameter ${addedParamCount + 2} Key">
            </div>
            <div class="col-md-4">
                <input type="text" class="form-control" id="parameterValue${addedParamCount + 2}" placeholder="Enter Parameter ${addedParamCount + 2} Value">
            </div>
            <button class="btn btn-primary deleteParam">-</button>
        </div>`

    // Convert the element string to DOM node
    let paramElement = getElementfromString(string);

    // Append to params container
    params.appendChild(paramElement);

    // Add event listener to remove the parameter on clicking - button
    let deleteParam = document.getElementsByClassName('deleteParam');
    for (item of deleteParam){
        item.addEventListener('click', (e)=>{
            e.target.parentElement.remove();
        })
    }

    addedParamCount++;
})

// If the user clicks on submit button
let submit = document.getElementById('submit')
submit.addEventListener('click', ()=>{
    // Show please wait in the response box
    document.getElementById('responsePrism').innerText = 'Please Wait... Fetching Response...';

    // Fetch all user inputs
    let url = document.getElementById('url').value;
    let requestType = document.querySelector("input[name='requestType']:checked").value;
    let contentType = document.querySelector("input[name='contentType']:checked").value;

    let data = {};

    // If params option selected
    if(contentType == 'params'){
        for(let i=0; i<addedParamCount+1; i++){
            if(document.getElementById('parameterKey' + (i+1)) != undefined){
                let key = document.getElementById('parameterKey' + (i+1)).value;
                let value = document.getElementById('parameterValue' + (i+1)).value;
                data[key] = value;
            }
        }
        data = JSON.stringify(data);
    }
    else{
        data = document.getElementById('requestJsonText').value
    }

    // Debug logs
    console.log("URL is", url)
    console.log("RequestType is", requestType)
    console.log("ContentType is", contentType)
    console.log('Data is', data)

    // If GET request
    if(requestType == 'GET'){
        fetch(url, {
            method: 'GET',
        })
        .then(response=> response.text())
        .then((text) => {
            document.getElementById('responsePrism').innerText = text;
        });
    }
    else{
        fetch(url, {
            method: 'POST',
            body: data,
            headers: {
                'Content-Type': 'application/json; charset=UTF-8'
            }
        })
        .then(response=> response.text())
        .then((text) => {
            document.getElementById('responsePrism').innerText = text;
           
        });
    }
})
