const inBtn = document.getElementById('increment');

const deBtn = document.getElementById('decrement');

const reBtn = document.getElementById('reset');

const message = document.getElementById('message')


inBtn.addEventListener('click', () => {
    let counter =Number(document.getElementById('count').innerText)
    counter += 1;

    if (counter <= 10) {
        message.innerText = 'Keep going! You can do it!';
     
    
    } else if (counter > 10 && counter <= 100) {
        message.innerText = 'Great job! You are halfway there!';
    } else {
        message.innerText = 'Amazing!You have reached your goal!';
    }
    document.getElementById('count').innerText = counter;
     
    
   
});
deBtn.addEventListener('click', () => {
    let counter =Number(document.getElementById('count').innerText)
    counter -= 1;

    if (counter < 0) {
        message.innerText = 'Counter cannot be less than 0';
        return;
    
    }
    document.getElementById('count').innerText = counter;
     
    
   
});

reBtn.addEventListener('click', () => {
    document.getElementById('count').innerText = 0;
    message.innerText = 'Counter has been reset!';
});
    
    
     
    
   
