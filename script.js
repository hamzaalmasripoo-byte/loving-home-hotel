function showBookingForm(room='Standard Dog Room'){
  window.location.href='Booking.html?room='+encodeURIComponent(room);
}

function submitBooking(e){
  e.preventDefault();
  const name=document.getElementById('name').value;
  const dogName=document.getElementById('dogName').value;
  const roomType=document.getElementById('roomType').value;
  const nights=parseInt(document.getElementById('nights').value);
  let pricePerNight;
  switch(roomType){
    case 'Luxury Dog Suite': pricePerNight=100; break;
    case 'Deluxe Dog Room': pricePerNight=75; break;
    default: pricePerNight=50;
  }
  const total=pricePerNight*nights;
  document.getElementById('bookingResult').innerText=`تم الحجز بنجاح ${name} و ${dogName}. السعر الإجمالي: $${total}`;
  document.getElementById('bookingForm').reset();
}

function submitContact(e){
  e.preventDefault();
  const name=document.getElementById('contactName').value;
  document.getElementById('contactResult').innerText=`شكراً ${name}، تم إرسال رسالتك بنجاح!`;
  e.target.reset();
}

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded',function(){
  const hamburger=document.querySelector('.hamburger');
  const menu=document.querySelector('.menu');
  
  if(hamburger){
    hamburger.addEventListener('click',function(){
      menu.classList.toggle('active');
    });
    
    // Close menu when clicking on a link
    const menuLinks=menu.querySelectorAll('a');
    menuLinks.forEach(link=>{
      link.addEventListener('click',function(){
        menu.classList.remove('active');
      });
    });
  }
});