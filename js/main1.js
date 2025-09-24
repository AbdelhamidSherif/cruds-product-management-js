
//#region Steps
/*
1- get total
2-create product
3-save localstorage
4-clear inputs
5-read
6-delete
7-update
8-count
9-search
10-clean data
*/
//#endregion

//#region Html Elements

let title = document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let count = document.getElementById("count");
let category = document.getElementById("category");
let submit = document.getElementById("submit");
let btnDelete = document.getElementById("deleteAll");
let mood = "create";
let temp;
//#endregion

//#region Get Total
function getTotal() {
  if (price.value != "") {
    let result = +price.value + +taxes.value + +ads.value - +discount.value;
    total.innerHTML = result;
    total.style.backgroundColor = "green";
  } else {
    total.innerHTML = "";
    total.style.backgroundColor = "#a00d02";
  }
}
//#endregion

//#region Create Element
let dataPro;
if (localStorage.product != null) {
  dataPro = JSON.parse(localStorage.product);
} else {
  dataPro = [];
}
console.log(Array.isArray(dataPro));
submit.addEventListener("click", () => {
  let newpro = {
    title: title.value.toLowerCase(),
    price: price.value,
    taxes: taxes.value,
    ads: ads.value,
    discount: discount.value,
    total: total.innerHTML, // value كنا عملناها  input لكن لو هو كان  input علشان ده مش  innerHTML احنا خليناها
    count: count.value,
    category: category.value.toLowerCase(),
  };

  if (title.value != "" 
    && price.value != "" 
    && category.value != "" 
    && count.value <=100 /* newpro.count <= 100*/) {
    if (mood === "create") {
      if (newpro.count > 1) {
        for (let i = 0; i < newpro.count; i++) {
          dataPro.push(newpro);
        }
      } else {
        dataPro.push(newpro);
      }
    } else {
      dataPro[temp] = newpro;
      mood = "create";
      submit.innerHTML = "create";
      count.style.display = "block";
    }
    clearData();
  }

  localStorage.setItem("product", JSON.stringify(dataPro));
  console.log(dataPro);

//   clearData();
  showData();
});
//#endregion

//#region Clear inputs
function clearData() {
  title.value = "";
  price.value = "";
  taxes.value = "";
  ads.value = "";
  discount.value = "";
  total.innerHTML = "";
  count.value = "";
  category.value = "";
}
//#endregion

//#region Show Data
function showData() {
  getTotal();
  let table = "";
  for (let i = 0; i < dataPro.length; i++) {
    table += `
     <tr>
         <td>${i+1}</td>
         <td>${dataPro[i].title}</td>
         <td>${dataPro[i].price}</td>
         <td>${dataPro[i].taxes}</td>
         <td>${dataPro[i].ads}</td>
         <td>${dataPro[i].discount}</td>
         <td>${dataPro[i].total}</td>
         <td>${dataPro[i].category}</td>
         <td><button onclick="updateDate(${i})" id="update">update</button></td>
         <td><button onclick="deletData(${i} )" id="delete">delete</button></td>
    </tr>
    `;
  }
  document.getElementById("tbody").innerHTML = table;
  //   let btnDelete = document.getElementById("deleteAll");
  if (dataPro.length > 0) {
    btnDelete.innerHTML = `  
    <button>Delete All(${dataPro.length})</button>
    `;
    btnDelete.style.display = "block";
  } else {
    btnDelete.style.display = "none";
  }
}
showData();

//#endregion

//#region Delete All
btnDelete.addEventListener("click", () => {
  dataPro.splice(0, dataPro.length);
  localStorage.clear();
  //   localStorage.product = JSON.stringify(dataPro);
  showData();
});
//#endregion

//#region Delete Data
function deletData(i) {
  dataPro.splice(i, 1);
  localStorage.product = JSON.stringify(dataPro);
  showData();
}
//#endregion

//#region Update Data
function updateDate(i) {
  title.value = dataPro[i].title;
  price.value = dataPro[i].price;
  taxes.value = dataPro[i].taxes;
  ads.value = dataPro[i].ads;
  discount.value = dataPro[i].discount;
  getTotal();
  count.style.display = "none";
  category.value = dataPro[i].category;
  submit.innerHTML = "Update";
  mood = "update";
  temp = i;
  scroll({
    top: 0,
    behavior: "smooth",
  });
}
//#endregion

//#region searchMode
let searchMode = "title";
function getSearchMode(id) {
  let search = document.getElementById("search");
  if (id == "search-title") {
    searchMode = "title";
    // search.placeholder = "Search By Title";
  } else {
    searchMode = "category";
    // search.placeholder = "Search By Category";
  }
  //   search.placeholder = `Search by ${searchMode}`;  // هيبقي اسمول Tحرف ال
  let lastWord = searchMode.split(" ").pop(); // هيبقي كابيتال Tحرف ال
  let formattedWord = lastWord.charAt(0).toUpperCase() + lastWord.slice(1);
  search.placeholder = `Search By ${formattedWord}`;
  search.focus();
  search.value = "";
  showData();
}
//#endregion

//#region searchData
function searchData(value) {
  let table = "";
  if (searchMode == "title") {
    for (let i = 0; i < dataPro.length; i++) {
      if (dataPro[i].title.includes(value.toLowerCase())) {
        table += `
    <tr>
        <td>${i}</td>
        <td>${dataPro[i].title}</td>
        <td>${dataPro[i].price}</td>
        <td>${dataPro[i].taxes}</td>
        <td>${dataPro[i].ads}</td>
        <td>${dataPro[i].discount}</td>
        <td>${dataPro[i].total}</td>
        <td>${dataPro[i].category}</td>
        <td><button onclick="updateDate(${i})" id="update">update</button></td>
        <td><button onclick="deletData(${i} )" id="delete">delete</button></td>
   </tr>
   `;
      }
    }
  } else {
    for (let i = 0; i < dataPro.length; i++) {
      if (dataPro[i].category.includes(value.toLowerCase())) {
        table += `
            <tr>
                <td>${i}</td>
                <td>${dataPro[i].title}</td>
                <td>${dataPro[i].price}</td>
                <td>${dataPro[i].taxes}</td>
                <td>${dataPro[i].ads}</td>
                <td>${dataPro[i].discount}</td>
                <td>${dataPro[i].total}</td>
                <td>${dataPro[i].category}</td>
                <td><button onclick="updateDate(${i})" id="update">update</button></td>
                <td><button onclick="deletData(${i} )" id="delete">delete</button></td>
           </tr>
           `;
      }
    }
  }

  document.getElementById("tbody").innerHTML = table;
}

//#endregion
