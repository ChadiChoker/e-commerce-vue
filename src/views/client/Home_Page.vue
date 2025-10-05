<template>
  <el-container>
    <el-main class="home-container">

      <div class="hero-section">
        <div class="content">
          <h1 class="title">Find the Perfect Phone for You</h1>
          <p class="subtitle">
            Discover the latest smartphones and accessories at unbeatable prices.
          </p>
          <el-button type="primary" size="large" @click="$router.push('/phones')">
            Shop Now
          </el-button>
        </div>
        <div class="image-section">
          <img
            src="/images/alexander-andrews-Wzs4-QEmCUQ-unsplash.jpg"
            alt="Latest Phones"
            class="banner"
          />
        </div>
      </div>

      <div class="about-section">
        <h2 class="about-title">About Us</h2>
        <p class="about-description">
          We are a leading provider of the latest smartphones and accessories, dedicated to helping you find the perfect device to suit your needs. Our mission is to deliver high-quality products at affordable prices, backed by exceptional customer service.
        </p>
        
      </div>
    </el-main>
  </el-container>
</template>

<style scoped>
.home-container {
  padding: 40px 10%;
  background: #ffffff; /* White background to match the main layout */
}

.hero-section {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 40px;
  margin-bottom: 60px; /* Add space between hero and about sections */
}

.content {
  max-width: 45%;
  text-align: left;
}

.title {
  font-size: 3rem;
  font-weight: bold;
  color: #222;
  margin-bottom: 20px;
}

.subtitle {
  font-size: 1.3rem;
  color: #555;
  margin: 20px 0;
  line-height: 1.6;
}

.banner {
  max-width: 100%;
  height: auto;
  border-radius: 12px;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
}

.image-section {
  flex: 1;
  display: flex;
  justify-content: center;
}

/* About Us Section */
.about-section {
  text-align: center;
  padding: 60px 20%;
  background: #f5f7fa; /* Light background for contrast */
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.about-title {
  font-size: 2.5rem;
  font-weight: bold;
  color: #222;
  margin-bottom: 20px;
}

.about-description {
  font-size: 1.1rem;
  color: #555;
  line-height: 1.8;
  margin-bottom: 30px;
}

/* Button Styles */
.el-button {
  font-size: 1rem;
  font-weight: 500;
  padding: 12px 24px;
  border-radius: 8px;
  transition: background-color 0.3s ease, transform 0.3s ease;
}

.el-button--primary {
  background-color: #409eff;
  border-color: #409eff;
}

.el-button--primary:hover {
  background-color: #66b1ff;
  transform: translateY(-2px);
}

.el-button--success {
  background-color: #67c23a;
  border-color: #67c23a;
}

.el-button--success:hover {
  background-color: #85ce61;
  transform: translateY(-2px);
}
</style>