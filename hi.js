 let cont2 = document.querySelector('.contener');

let editmodal = document.querySelector('.editmodal');
let editname = document.querySelector('.editname');
let editdist = document.querySelector('.editdist')
let editstatus = document.querySelector('.editstatus')
let cancel1 =document.querySelector('.cancel1')
let submit1= document.querySelector('.submit1')


cancel1.onclick = () => {
    editmodal.close();
}

let date = [
    {
        id: 1,
        name: 'razdelni sayt',
        distritor: '06HOBneHMe AM3aMHa KopnopaTBHoro canTaC yueToM COBpeMeHHbIX TEHACHUM',
        status: 1,
    },
    {
        id: 2,
        name: 'razdelni sayt',
        distritor: '06HOBneHMe AM3aMHa KopnopaTBHoro canTaC yueToM COBpeMeHHbIX TEHACHUM',
        status: 1,
    },
]


function get(date) {
    cont2.innerHTML = '';
    date.forEach(element => {

        let div = document.createElement('div');
        div.classList.add('box')

        let action = document.createElement('div')
        action.classList.add('action')
        let name = document.createElement('h2');
        name.innerHTML = element.name;

        let action1 = document.createElement('div')
        action1.classList.add('action1')

        // edit
        let edit = document.createElement('button')
        edit.classList.add('icon')
        edit.innerHTML = '🧹'

         edit.onclick = () => {
    editmodal.showModal();
    editname.value = element.name;
    editdist.value = element.distritor;
    editstatus.value = element.status;

    submit1.onclick = null; 
    submit1.onclick = () => {
        element.name = editname.value;
        element.distritor = editdist.value;
        element.status = +editstatus.value;
        get(date);
        editmodal.close();
    }
}


        // delet
        let delet = document.createElement('button')
        delet.classList.add('icon')
        delet.innerHTML = '🗑'
        delet.onclick = () => {
            date = date.filter((elem) => elem.id != element.id)
            get(date)
        }


        // distritor
            let distritor = document.createElement('p');
            distritor.classList.add('dist')
            distritor.innerHTML = element.distritor;
     
            // status
            let status = document.createElement('p');
            status.classList.add('status')
            status.classList.add(element.status == 1 ? 'active' : 'inactive');
            status.innerHTML = element.status == 1 ? 'Active' : 'Inactive';


            action1.append(edit, delet)
            action.append(name, action1);
            div.append(action, distritor, status);
            cont2.appendChild(div)
        });
}
get(date);



// search
let search = document.querySelector('.search1')
search.oninput = () => {
    let value = search.value.toLowerCase()
    let newdate = date.filter((ele) => {
        return (ele.name.toLowerCase().includes(value))
    })
    get(newdate)
}


// add      

let addmodal = document.querySelector('.addmodal');
let add = document.querySelector('.add');
let addname = document.querySelector('.addname');
let adddist = document.querySelector('.adddist')
let addstatus = document.querySelector('.addstatus')
let submit = document.querySelector('.submit');
let cancel = document.querySelector('.cancel');


add.onclick = () => {
    addmodal.showModal();
}

// cancel 

cancel.onclick = () => {
    addmodal.close()
}

// submit
submit.onclick = () => {
    let obj = {
        id:Date.now(),
        name: addname.value,
        distritor: adddist.value,
        status: +addstatus.value
    }
    let arr=[...date,obj]
    addmodal.close();
    get(arr);  
    addname.value=''
    adddist.value=''
    addstatus.value =1
}
