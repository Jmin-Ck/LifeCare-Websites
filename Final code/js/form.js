var form = document.querySelector(".contactus-box");

var HTML = `<form action="">
<label for="name">Name</label>
<input type="text" name="Name" id="name" />

<label for="subject">Subject</label>
<input type="text" name="Subject" id="subject" />

<label for="email">Email</label>
<input type="email" name="Email" id="email" />

<label for="phone">Phone</label>
<input type="tel" name="Phone" id="phone" />

<label for="message">Message</label>
<textarea name="Message" id="message" cols="30"></textarea>

<input type="submit" value="Send" />
</form>`;

form.insertAdjacentHTML("beforeend", HTML);
