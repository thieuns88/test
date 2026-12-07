/*
alert('Chào bạn');
document.write('Cảm ơn bạn!');

var A="12"+7.5;
document.write(A);
*/

function Tong()
{
	var x,y,sum;
	x=parseFloat(document.getElementById('a').value);
	y=parseFloat(document.getElementById('b').value);
	sum=x+y;
	document.getElementById('kq').value=sum;
}