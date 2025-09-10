let shoppingList = [
    "Milk",
    "Eggs",
    "Bread",
    ["Apples", "Bananas", "Oranges"],
    ["Potatoes", "Tomatoes", "Onions"]
];

//Accessing Specific Value
let firstItem=shoppingList[0];
console.log("First item in the grocery items list is "+firstItem);

//Implementing push Method
shoppingList.push("Carrots");
console.log("Grocery items list is ");
console.log(shoppingList)

//Implementing pop Method
console.log("Before implementing pop method. List is ");
console.log(shoppingList);
shoppingList.pop();
console.log("After implementing pop method. List is ");
console.log(shoppingList);

//Implementing splice Method
console.log("Before implementing splice method. List is ");
console.log(shoppingList);
let vegetables=shoppingList[4];
vegetables.splice(1,2,'Cucumbers','Bell Peppers');
console.log("After implementing splice method. List is ");
console.log(shoppingList);



let student = {
    name: "Amit",
    age: 20,
    grade: "A",
    address: {
        street: "123 Main St",
        city: "Anytown",
        country: "India"
    }
};

//Fetching Specific Value
let name=student.name;
console.log("Student name is "+name);

//Adding Value
student.phone="123-456-7890";
console.log("updated student object is ")
console.log(student);

//Removing Value
console.log("Before deleting grade:");
console.log(student);
delete student.grade;
console.log("After deleting grade:");
console.log(student);


//Modifying Value
console.log("Before changing age:");
console.log(student);
student.age=21;
console.log("After changing age:");
console.log(student);


//3.
//Understanding if Statements
function checkNuber(num){
    if(num>0){
        return "Positive";
    }
    if(num<0){
        return "Negative";
    }
    if(num==0){
        return "Zero";
    }
}
console.log("10 is "+checkNuber(10));
console.log("-8 is "+checkNuber(-8));
console.log("0 is "+checkNuber(0));

// Implementing else if Statements
function markGrade(g){
    if(g>=90 && g<=100){
        return"A";
    }
    else if(g>=80 && g<90){
        return "B";
    }
    else if(g>=70 && g<80){
        return "C";
    }
    else if(g>=60 && g<70){
        return "D";
    }
    else{
        return "F";
    }
}
console.log("Mark is 95. Grade is "+markGrade(95));
console.log("Mark is 82. Grade is "+markGrade(82));
console.log("Mark is 76. Grade is "+markGrade(76));
console.log("Mark is 61. Grade is "+markGrade(61));
console.log("Mark is 45. Grade is "+markGrade(45));



//Exploring Truthy/Falsy Concepts
function TruthyFalsy(a){
    if(a){
        return "Truthy";
    }
    else{
        return "Falsy";
    }
}
console.log(TruthyFalsy(""));
console.log(TruthyFalsy("HII!!"));