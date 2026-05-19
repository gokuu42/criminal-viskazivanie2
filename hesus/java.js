// let n = prompt('введите число', '');
// let sum = 0;
// for (let i = 1; i <= n; i++){
//     if (i % 2 == 0){
//     sum = sum + i;
//     }
// }
// console.log(sum)



// let n = prompt('введите число', '');
// let sum = 0;
// let i = 1;
// while (i <= n) {
//     if (i % 2 == 0){
//      sum = sum + i;
//     }
//     i++;
// }
// console.log(sum)



// let n = prompt('введите число', '');
// let mul = 1;
// for (let i = 1; i <= n; i++){
//     mul = i * mul
// }
// console.log(mul)



// let n = prompt('введите число', '');
// let mul = 1;
// let i = 1;
// while (i <= n){
//     mul = i * mul;
//     i++;
// }
// console.log(mul)

///////////////////////////////////////////////////////////////////

// let n = prompt('введите число', '');
// let sum = 0;
// for(let i = 1; i <= n; i++){
//     if (i % 15 != 0 && (i % 3 == 0 || i % 5 == 0)){
//         sum = sum + 1;
//     }
// }
// console.log(sum)



// let n = prompt('введите число для умножения))', '');
// let i = 1
// while(i <= n){
//     console.log(`${n} * ${i} = ${n * i}`);
//     i++;
// }

/////////////////////////////////////////////////////////////

// let n = prompt('введите КОЛИЧЕСТВО ЗВЕЗДОЧЕК', '');
// let stolb ="";

// for(let j = 0; j < n; j++){
//    stolb +="*"
// }
// console.log(stolb)

// let l = ""

// for(let j = 0; j <= n; j++){
//     if (j == 0 || j == n){
//         l += '*'
//     }
//     else{
//         l += " "
//     }
// }

// for(let j = 0; j < (n - 2); j++){
//    console.log(l)
// }
// console.log(stolb)

//////////////////////////////////////////////////////////////

// let n = prompt('введите КОЛИЧЕСТВО ЗВЕЗДОЧЕК', '');
// let j = " "
// for(let i = 0; i < n; i++){
//     console.log()
// }

//    *
//   ***
//  *****
// *******

////////////////////////////////////

// let browser = prompt('введите браузер', '');
// if (browser === 'edge'){
//     alert( "You've got the Edge!" );
// }
// else if (browser === 'Chrome' || browser === 'Firefox' || browser === 'Safari' || browser === 'Opera'){
//     alert( 'Okay we support these browsers too' );
// }
// else {alert( 'We hope that this page looks ok!' );
// }

////////////////////////////////

// const number = +prompt('Введите число между 0 и 3', '');
// switch (number) {
//     case 0:
//       alert('Вы ввели число 0'); 
//       break;
//     case 1:
//         alert('Вы ввели число 1');
//         break;
//     case 2:
//     case 3:  
//         alert('Вы ввели число 2, а может и 3');
//         break; 
// }

/////////////////////////////////////////

// function message(){
//     let ilya = 'илюха реп'
//     alert(ilya);
// } 
// message();

// function lol(from, text){
//     alert(from + ":" + text)
// }
// lol('илюха', ' айзек');

// function message(name, age){
//     alert(`${name} darova! ${age} let ebat ty starii`);
// } 
// message('ilya ', 120);

// function sum(a, b, c){
//     return  a + b + c;
// }
// let plus = sum(1, 4, 2);
// alert(plus)

///////////////////////////////////////////

// function checkAge(age) {
//  return (age > 18) ? true : confirm('Родители разрешили?');
// }
// checkAge(19)

// function checkAge(age){
//     return ((age > 18) || confirm('Родители разрешили?'));
// }
// checkAge(13)


// function min(a, b){
//     if (a > b){
//         return confirm (b);
//     }else{
//         return confirm(a);
//     }
// }
// min(1, 3)



// function pow(x, n){
//     return x ** n;
// }
// alert(pow(5, 2))

//////////////////////////////////////////////

// function calculator(a, b, c){
//  switch(c){
//     case '+':
//         let sum = a + b;
//         alert(`${a} ${c} ${b} = ${sum}`);
//         break;
//     case '-':
//         let raz = a - b;
//         alert(`${a} ${c} ${b} = ${raz}`);
//         break;
//     case '*':
//         let mul = a * b;
//         alert(`${a} ${c} ${b} = ${mul}`);
//         break;
//     case '/':
//         let des = a / b;
//         alert(`${a} ${c} ${b} = ${des}`);
//         break;
//     case '**':
//         let stp = a ** b;
//         alert(`${a} ${c} ${b} = ${stp}`);
//         break;
//     case '%':
//         let dels = a % b;
//         alert(`${a} ${c} ${b} = ${dels}`);
//         break;
//  }
// }
// calculator(3, 4, '/')
/////////////////////////////////////////////////////////
// let salares = {
//     jonh: 100,
//     peter : 120,
//     mary: 0,
//     bob: -50,
// };
// function getaveragesalary(salares){
//     let index = 0;
//     let sum = 0;

//     for(let key in salares){
//         if (salares[key] > 0){
//             index++;
//             sum += salares[key];
//         }

//     }
//     if (sum = 0) return 0;
//     return (sum / index);
// }
// console.log(getaveragesalary(salares));

///////////

// let salares = {
//     jonh: 100,
//     peter : 160,
//     mary: 0,
//     bob: -50,
//     kyrill: 160,
// };
// function getaveragesalary(salares){
//     let text = "самая высоккя зарплата у ";
//     let max = 0;

//     for(let key in salares){
//         if (max < salares[key]){
//             max = salares[key];
//         }
//     }
//      for(let key in salares){
//         if (max == salares[key]){
//             text += key + ', ';
//         }
//      }
//     return `${text} -  ${max}`;
// }
// console.log(getaveragesalary(salares));

/////////////

// let salares = {
//     jonh: 100,
//     peter : 160,
//     mary: 0,
//     bob: -50,
//     kyrill: 160,
// };
// function addandsum(salares, name, salary){
//     let i = 0;
//     for(let key in salares){
//         if (name == key){
//             i++;
//             salares[key] = salary;
//         }
//     }
//     if (i == 0) salares[name] = salary;
//     let sum = 0;
//     for (let key in salares){
//         sum += salares[key];
//     }
//     return sum;
// }
// console.log(addandsum(salares, 'peter', 200));
// addandsum(salares, 'mark', 42)

///////////

//  let salares = {
//     jonh: 100,
//     peter : 160,
//     mary: 0,
//     bob: -50,
//     kyrill: 160,
// };
// function salaryrange(salares){
//     let group ={
//         junior: 0,
//         middle: 0,
//         seior: 0,
//     }
//     for(let key in salares){
//         if(salares[key] < 100){
//             group[junior] += 1;
//         }else if(salares[key]  >= 100 && salares[key] < 200){
//             group[middle] += 1;
//         }else{
//             group[seior] += 1;
//         }
//     }
//     return(group);
    
//     }
//     let k = salaryrange(salares);
//     for(let key in k){
//         console.log(key + '-' + k[key])
// }

//////////////

// let calculator = {
//     read(a, b){
//         this['a'] = a;
//         this['b'] = b;
//     },

//     sum(){
//         return this['a'] + this['b'];
//     },
//     mul(){
//         return this['a'] * this['b'];
//     }

// };

// calculator.read(1, 2);
// alert(calculator.sum(1, 2));
// alert(calculator.mul(1, 2));
///////

// let ladder = {
//   step: 0,
//   up() {
//     this.step++;
//     return this;
//   },
//   down() {
//     this.step--;
//     return this;
//   },
//   showStep: function() { 
//     alert( this.step );
//     return this;
//   }
// };
// ladder.up().up().down().showStep().down().showStep();

//////////

// let user = {
//     name: "alex",
//     getname: ()=> {
//         return user.name
//     },
// }
// alert(user.getname())

//2zadanie

// function greet(){
//     return "hello," + this.name
// };
// let user = {name: "alex"};
// function greetalex(){
//     return "hello, " + user.name;
// }
// alert(greetalex())

//zadanie3

// let user = {
//     name: "alex",
//     sayhi(){alert(this.name);
//     },
// };
// user.sayhi();

// let fn = _.cloneDeep(user.sayhi);
// fn()
////////////////////////////////////////////

// function Calculator (){
//     this.read = function(){
//         this.a = +prompt('введите первое число','');
//         this.b = +prompt('введите второе число','');
//     };
//     this.sum = function(){
//         return this.a + this.b;
//     };
//     this.mul = function(){
//         return this.a * this.b;
//     };
// };
// let calculator = new Calculator();
// calculator.read();

// alert( "Sum=" + calculator.sum() );
// alert( "Mul=" + calculator.mul() );

////////////////////////////////////////////////////////////////////////////////

// function createaccount(owner, startbalance){
//     return {
//         owner:owner,
//         balance: startbalance,
//         locked:false,
//         pin:1234,
//         count:0,
//         history:{},

//         deposit(amount, pincode){
//              if (this.locked == true){
//                 console.log('счет заблокирован');
//                 return;
//             }

//             if(this.pin != pincode){
//                 console.log('пиннкод неверный');
//                 this.count++;
//                 this.error();
//                 return;
//             }


//             if(amount<= 0){
//                 console.log('мало');
//                 return;
//             }
//             this.balance += amount;
//             this.history['log1'] = 'операция: deposit, сумма: ' + amount + ',ecgtiyj';
//         },



//         withdraw(amount, pincode){
//             if (this.locked == true){
//                 console.log('счет заблокирован');
//                 return;
//             }

//             if(this.pin != pincode){
//                 console.log('пиннкод неверный');
//                 this.count++;
//                 this.error();
//                 return;
//             }

//             if (this.balance < amount){
//                 console.log('ты бедный');
//                 return;
//             }

//             if(amount<= 0){
//                 console.log('мало');
//                 return;
//             }
//            this.balance -= amount;
//         },



    
//         getbalance(pincode){
//              if (this.locked == true){
//                 console.log('счет заблокирован');
//                 return;
//             }

//             if(this.pin != pincode){
//                 console.log('пиннкод неверный');
//                 this.count++;
//                 this.error();
//                 return;
//             }
//             console.log(this.balance)
//         },



//         lock(){
//             if (this.locked != true){
//                 this.locked = true;
//             }
//             console.log('счет заблокирован')
//         },




//         unlock(pincode){
//             if(this.pin != pincode){
//                 console.log('пиннкод неверный');
//                 this.count++;
//                 this.error();
//                 return;
//             }
//             if (this.locked == true){
//                 this.locked = false;
//                 this.error = 0
//             }
//             console.log("счет разблокирован");
//         },


//         error(){
//             if (this.count >= 3){
//                 if (this.locked != true){
//                     this.locked = true;
//                 }
//             }
//         },



//         history(pin){

//         },
//     };
// }
// let a = createaccount("alexey", 42);
// a.deposit(24, 1234);
// a.withdraw(41, 1234);
// a.getbalance(1234);

///////////////////////////////////////////////////////////////////////////////

// let pet = {
//     name: 'denis',
//     hunger:50,
//     happiness:50,
//     energy:50,
//     age:0,
//     alive: true,


//     feed(amount){
//         if (this.alive == false){
//             console.log('ваш любимый и единственный друг умер');
//             return;
//         };

//         if (amount > 0){
//             this.hunger -= amount;
//             this.happiness += 10;
//         }

//         if ((this.hunger < 0) || (this.hunger > 120)){
//             this.alive = false;
//             console.log('ваш любимый и единственный друг умер');
//             return;

//         };
//     },




//     play(time){
//         if (this.alive == false){
//             console.log('ваш любимый и единственный друг умер');
//             return;
//         };

//         if (time > 0){
//             this.happiness -= amount;
//             this.hunger += 10;
//         }

//         if ((this.hunger < 0) || (this.hunger > 120)){
//             this.alive = false;
//             console.log('ваш любимый и единственный друг умер');
//             return;

//         };
//     },
//     sleep(hours){

//     },
//     nextday(){

//     },
// }

// function printstatus(pet){
//     console.log('*состояние питомца*');
//     console.log(`имя: ${pet.name}`);
//     console.log(`голод: ${pet.hunger}/100`);
//     console.log(`счастье: ${pet.happiness}/100`);
//     console.log(`энергия: ${pet.energy}/100`);
//     console.log(`возраст: ${pet.age} года`);
//     console.log(`статус: ${pet.alive}`);
// }

// let a = pet;
// a.feed(20);
// a.
// printstatus(pet)

//////////////////////////////////////////////////////////////////////////

// let a = +prompt('введите первое число', "")
// let b = +prompt('введите второе число', "")
// alert(a + b)

//

// function readNumber(){
//     let a = prompt('введите число', "");
//     if(isFinite(a) == false){
//         readNumber();
//     }else if (a == '' || a == null){
//         return null;
//     }
//         return a;
// }
// alert(readNumber())

//

// function random(min, max){
//     let rand =  Math.random() * (max-min) + min ;
//     alert(rand)
// };
// random(1, 5);
// random(1, 5);
// random(1, 5);

//

// function randomInteger(min, max){
//    let rand =  Math.random() * (max-min) + min ;
//     alert(Math.floor (rand))
// };
// randomInteger(1, 10);
// randomInteger(1, 10);
// randomInteger(1, 10);

///////////////////////////////

// function ucFirst(str){
//     str = str[0].toUpperCase() + str
//     alert(str)
// }
// ucFirst('rghh')

//

// function checkSpam(str){
//     let lowstr = str.toLowerCase()
//     if ( lowstr.includes("xxx") || lowstr.includes("viagra")) {
//         return true;
// }else {return false};
// }

// alert(checkSpam("innocent rabbit") )
// alert(checkSpam('buy ViAgRA now') )
// alert(checkSpam('free xxxxx') )

//

// function truncate(str, maxlength){
//     if (str.length > maxlength){
//         return str.slice(0, maxlength - 1) + '...'
//     }
//     return str;
// }
// alert(truncate("Вот, что мне хотелось бы сказать на эту тему:", 20))

// alert(truncate("Всем привет!", 20))

//

// function extractCurrencyValue(str){
//     return str.slice(1);
// }
// alert (extractCurrencyValue('$120'))

////////////////////////////////////////////////////////////

// let styles = [
//     'Джаз', 'Блюз',
// ];
// styles.push('Рок-н-ролл');
// styles[Math.floor((styles.length - 1) / 2)] = 'Классика';
// alert(styles.shift());
// styles.unshift('Рэп', 'Регги');

// alert(styles)

//
// let sum = 0;
// let mass = [];
// function sumInput(){
    
//     let a = prompt('введите число сука', '');
//     if (isFinite(a) == false || a == '' || a == null){
        
//         for (let element of mass){
//             sum += element;
//         }
//         return sum
//     }else {
//         mass.push(+a)
//         sumInput();
//     }
// }
// alert(sumInput());

// //

// //////////////////////////////////////////

// //
// let library =  [
//     {
//        id: 1,
//     title: '1984',
//     author: 'john',
//     year: '1949',
//     isaviable: true,
//     genres:['политика'],borrowedby: null,
//     },
//     {
//        id: 2,
//     title: '1984',
//     author: 'john',
//     year: '1949',
//     isaviable: true,
//     genres:['политика, классика'],borrowedby: null,
//     },
//     {
//        id: 3,
//     title: '1984',
//     author: 'john',
//     year: '1949',
//     isaviable: true,
//     genres:['классика'],borrowedby: null,
//     },
//     {
//        id: 4,
//     title: '1984',
//     author: 'john',
//     year: '1949',
//     isaviable: true,
//     genres:['политика'],borrowedby: null,
//     },
//     {
//        id: 5,
//     title: '1984',
//     author: 'john',
//     year: '1949',
//     isaviable: true,
//     genres:['классика, политика, htfkbpv'],borrowedby: null,
//     },
//     {
//        id: 6,
//     title: '1984',
//     author: 'john',
//     year: '1949',
//     isaviable: true,
//     genres:['политика'],borrowedby: null,
//     },
//     {
//        id: 7,
//     title: '1984',
//     author: 'john',
//     year: '1949',
//     isaviable: true,
//     genres:['политика'],borrowedby: null,
//     },
//     {
//        id: 8,
//     title: '1984',
//     author: 'john',
//     year: '1949',
//     isaviable: true,
//     genres:['классика'],borrowedby: null,
//     },
//     {
//        id: 9,
//     title: '1984',
//     author: 'john',
//     year: '1949',
//     isaviable: true,
//     genres:['классика'],borrowedby: null,
//     },

// ];

// function addbook(book){
//     library.push(book);
// };
// function findbooksbyid (id){
//     for (let element of library){
//         if (element.id == id){
//             return element;
//         }
//     }
// }
// findbooksbyid(5)

// function findbooksbyauthor (author){
//     let arr = [];
//     for (let element of library){
//         if (element['author'] == author){
//             arr.push(element);
//         }
//     }
//     return arr;
// }
// findbooksbyauthor('john')

// function findbooksbygenres (genres){
//     let arr = [];
//     for (let element of library){
//         for (let namegenre of element.genres){
//             if(namegenre == genres){
//                 arr.push(element);
//             }
//         }
//     }
//     return arr;
// }
// findbooksbygenres('классика')
    
// let readers = [
//     {
//         id: 1,
//         name: 'john',
//         email: 'dsds@ff.com',
//         borrowedbooks: []
//     },
// ];
// function borrowbook(readerid, bookid){
//     if(library[bookid-1].isaviable == true){
//         library[bookid-1].isaviable = false;
//         library[bookid-1].borrowedby = readerid;
//         readers[readerid-1].borrowedbooks.push(bookid);
//     }else{
//         alert('книга занята')
//     }
// }
// function returnbook(readerid, bookid){
//     for (let element of readers[readerid-1].borrowedbooks){
//         if (element == bookid){
//             element = ''
//         }
//     };
//     readers[bookid-1].isaviable = true;
//     readers[bookid-1].borrowedby = null;
// }

//

// function camelize(str){
//   function camelize(str) {
//   return str
//     .split('-') 
//     .map(
//       (word, index) => index == 0 ? word : word[0].toUpperCase() + word.slice(1)
//     )
//     .join('');
// }
// }
// camelize("background-color");
// camelize("list-style-image");
// camelize("-webkit-transition");

////////////////////////////////////////

// function camelize(str){
//     let arr = str.split('-');
//     arr = arr.map((item, index) => {
//         if (index >=1){
//             return item[0].toUpperCase() + item.slice(1)
//         }else {
//             return item;
//         }
//     });
//     let sl = arr.join('');
//     alert(sl)
// }

// camelize("background-color");
// camelize("list-style-image");
// camelize("-webkit-transition");

//

// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// function filterrange(massive, a, b){
//     let conductor = [];
//     arr.forEach(element => {
//         if (element >= a && element <= b){
//             conductor.push(element);
//         }
//     });
//     return conductor;
// }
// let filtered = filterrange(arr, 3, 7);
// alert(filtered)

//

// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// function filterrange(massive, a, b){
//     let conductor = [];
//     arr = arr.forEach(element => {
//         if (element >= a && element <= b){
//             conductor.push(element);
//         }
//     });
//     arr = conductor
// }
// filterrange(arr, 3, 7);
// alert(arr)

//

// let arr = ["HTML", "JavaScript", "CSS"];
// function copySorted(massive){
//     let conductor = [];
//     arr.forEach(element => {
//         conductor.push(element);
//     });
//     conductor.sort;
//     return conductor;
// }
// let sorted = copySorted(arr)
// alert( sorted );
// alert( arr );


//задание1

// users = [
//     {name: 'вася', age: 25},
//     {name: 'петя', age: 17},
//     {name: 'маша', age: 30},
//     {name: 'оля', age: 19},
//     {name: 'даша', age: 16},
// ];
// function getadultnames(users){
//     let userage = users.filter((item) => {
//         if(item.age >= 18){
//             return true;
//         }
//         return false;
        
//     });
//     let names = userage.map(item => item.name);
//     let result = names.sort();
//     alert(result);
// };
// getadultnames(users)

//

// users = [
//     {name: 'вася', age: 25},
//     {name: 'петя', age: 17},
//     {name: 'маша', age: 30},
//     {name: 'оля', age: 19},
//     {name: 'даша', age: 16},
// ];
// let javascript{
//     youngest:{},
//     oldest:{}
// };
// function findyoungestandoldest(users){

// }

/////////////
// students = [
//     {student:'аня', passed: true},
//     {student:'борис', passed: true},
//     {student:'вика', passed: false},
// ];
// function allpassed(exams){
//     let pass = students.filter((item) => {
//         if(item.passed == true){
            
//         }
//     });
// };
// allpassed(exams)

////////////////////////////////////////



