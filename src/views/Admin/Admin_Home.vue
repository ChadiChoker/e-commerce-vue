<template>
    <div class="welcome-container">
      <div class="welcome-content">
        <div class="profile-section">
          <h1>Welcome, Admin</h1>
        </div>
      </div>
    </div>
  </template>

<style scoped>
.welcome-container {
  display: flex;
  width: 1200px;
  justify-content: center;
  align-items: flex-start;
  height: 80vh; 
  padding-top: 40px;
}

.welcome-content {
  text-align: center;
  background-color: #ffffff;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.05);
  width: 500px;
}

.welcome-content h1 {
  font-size: 2.5rem;
  font-weight: 600;
  color: #333;
}
</style>

