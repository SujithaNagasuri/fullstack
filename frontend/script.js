document.getElementById('registrationForm').addEventListener('submit', async (e) => {
    e.preventDefault();
  
    const formData = new FormData(e.target);
  
    try {
      const response = await fetch('http://localhost:3000/register', {
        method: 'POST',
        body: formData,
      });
  
      const result = await response.json();
      alert(result.message);
    } catch (error) {
      console.error('Error:', error);
      alert('Registration failed!');
    }
  });



  // Add this to script.js
document.getElementById('searchForm').addEventListener('submit', async (e) => {
    e.preventDefault();
  
    const username = document.getElementById('searchUsername').value;
  
    try {
      const response = await fetch(`http://localhost:3000/user/${username}`);
      const user = await response.json();
  
      if (response.status === 404) {
        alert(user.message);
        return;
      }
      console.log(user);
      // Display user details
      document.getElementById('displayUsername').textContent = user.username;
      document.getElementById('displayEmail').textContent = user.email;
      document.getElementById('displayDob').textContent = new Date(user.dob).toLocaleDateString();
      document.getElementById('displaySocialMedia').textContent = user.socialMedia;
      document.getElementById('displayProfilePic').src = `./${user.profilePic}`;
      document.getElementById('displayVideo').src = `./${user.video}`;
      document.getElementById('displayResume').href = `./${user.resume}`;
  
      // Show the user details section
      document.getElementById('userDetails').style.display = 'block';
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to fetch user details!');
    }
  });