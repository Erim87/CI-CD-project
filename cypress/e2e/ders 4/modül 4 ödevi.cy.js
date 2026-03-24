describe('httpbin tests', () =>{
it('response code should be 200', ()=>{
cy.request('https://httpbin.org/get')
.then((response)=>{
assert.equal(response.status, 200)
})
})
it('post request', () =>{
cy.request({
method:'POST',
url:'https://httpbin.org/post',
body:{
name:"erim"
}
}).then((response)=>{
cy.log("response body ::::::::", JSON.stringify(response.body));
assert.equal(response.status, 200)
assert.equal(response.body.json.name, "erim")
assert.property(response.body, "json")
assert.isObject(response.body)
assert.isBelow(response.duration, 1000)
})
})
it('PUT request', () => {

  cy.request({
    method: 'PUT',
    url: 'https://httpbin.org/put',
    body: {
      name: "Ali",
      job: "QA Engineer"
    }

  }).then((response) => {

    assert.equal(response.status, 200)
    assert.equal(response.body.json.name, "Ali")
    assert.equal(response.body.json.job, "QA Engineer")

  })

})
it('HEADER TEST', ()=> {
const request = {
method : 'GET',
url:'https://httpbin.org/get',
headers:{
'User-Agent':'QA-Test'
}
}
      cy.request(request).then(response => {
      assert.equal(200, response.status);
      assert.equal("QA-Test", response.requestHeaders['User-Agent']);
      
})

})
it('query parameter', ()=>{
cy.request({
url:'https://httpbin.org/get',
qs:{
name:'Ali'
},
}).then((response)=>{

assert.equal(response.status, 200)
assert.equal(response.body.args.name, 'Ali')
})
})
it('the use of random data', ()=>{

const randomNumber = Math.floor(Math.random()*100)

cy.request({
url:'https://httpbin.org/get',
qs:{
id: randomNumber
}

}).then((response)=>{

assert.equal(response.status, 200)
assert.equal(response.body.args.id, randomNumber.toString())

})

})
it('response body verification', () => {
  cy.request('https://httpbin.org/get')
    .then((response) => {

      // Assert style
      assert.property(response.body, 'headers')

      // Optional extra assert examples
      assert.equal(response.status, 200)
      assert.isObject(response.body)

    })
})
it('response time test', ()=>{

cy.request('https://httpbin.org/get')
.then((response)=>{

assert.isBelow(response.duration, 1000)
expect(response.duration).to.be.lessThan(1000)

})  

})  
it('error scenario test', ()=>{
cy.request({
url:'https://httpbin.org/status/404',
failOnStatusCode:false
}).then((response)=>{
expect(response.status).to.eq(404)
assert.equal(response.status, 404)
})
})
it('test send cookie', () => {
    cy.request({
      url: 'https://httpbin.org/headers',
    headers: {
      'Cookie': 'cookieName=cookieValue'
    }
}).then(response => {
      assert.equal(200, response.status);
      assert.equal("cookieName=cookieValue", response.requestHeaders['Cookie']);
    })
})
  
})

