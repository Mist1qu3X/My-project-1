//Получаем форму
const form = document.getElementById('ContactForm')

//Получаем поля ввода по id
const nameInput = document.getElementById('name')
const phoneInput = document.getElementById('phone')
const emailInput = document.getElementById('email')

// ... курс, сообщение и т.п.

//Добавляем обработку события ввода email
emailInput.addEventListener('input', validateEmail)

// Функциф обработки ввода email
function validateEmail()
{
   const emailRegex = /^[A-Za-z0-9\._]{3, 10}@[a-z0-9]{2, 10}\.[a-z]{2-9}$/;
   if(emailRegex.test(emailInput.value))
   {
      hideError(emailInput);
      return true;
   }
   else
   {
      showError(emailInput, "email должен состоять из 3-10 символов, содержать знак @, а также быть в домене .ru или .com");
      return false;
   }
}

//Функция показа ошибки и сообщения
function showError(input, message)
{
   const formControl = input.parentElement; // берём компонент, для которого показываем ошибку
   const errorElement = formControl.querySelector('.error') || document.createElement('div');
   errorElement.className = 'error';
   errorElement.textContent = message;
   formControl.appendChild(errorElement);
   if (!formControl.querySelector('.error')) {
      formControl.appendChild(errorElement);
   } else {
      // Если уже есть, просто обновляем текст
      formControl.querySelector('.error').textContent = message;
   }

   input.style.borderColor = 'red';
}

//Функция скрытия ошибки
function hideError(input)
{
   const formControl = input.parentElement;
   const errorElement = formControl.querySelector('.error');
   if(errorElement)
   {
      formControl.removeChild(errorElement);
   }
   input.style.borderColor = 'purple';
}

form.addEventListener('submit', function(e)
{
   e.preventDefault(); //Предотваращает отправку форм средством html

   const isEmailValid = validateEmail();
   if(isEmailValid)
   {
      form.submit(); //вручную вызываем
   }
});
