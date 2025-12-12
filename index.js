let moshin = {
    //properties = xossa
    key: 'value',
    balon:4,
    eshik:4,
    motor:true,
    rang:'oq',
    marka:{
        kompaniya:'Chevrolet',
        turi:'Cobalt'
    },
    yili:2023,
    //method  =  metodi
    gaz:function(){
        console.log('yuridi')
    }
}

//   getting prop
console.log(moshin.marka.turi)

//call method
moshin.gaz()

//setting prompertily
moshin.rang = 'qora'
console.log(moshin.rang)

//DOM  =  Document Oject Model
document.body.children[0].innerText = 'GOOD By'


moshin.rang = 'yellow'
document.body.children[3].children[2].innerText = 'Normalni'