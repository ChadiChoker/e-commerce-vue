<template>
  <div class="phone-list">
    <div class="phone-card" v-for="phone in phones" :key="phone.id">
      <img :src="`${phone.PhoneImages[0]?.imageUrl}`" alt="Phone Image" class="phone-image" />
      <div class="phone-info">
        <h3 class="phone-name">{{ phone.name }}</h3>
        <p class="phone-price">${{ phone.price }}</p>
        <button @click="viewDetails(phone)" class="view-details-btn">View Details</button>
      </div>
    </div>
  </div>

  <el-dialog v-model="showModal" width="700px" @close="closeModal">
    <template #header>
      <h2 class="modal-header">{{ selectedPhone?.name }}</h2>
    </template>

    <div class="phone-modal-content" style="max-height: 80vh; overflow-y: auto;">
      <img :src="`${selectedPhone?.PhoneImages[0]?.imageUrl}`" class="modal-image" />
      
      <p class="modal-price">${{ price }}</p> 

      <h3>Description</h3>
      <p class="modal-description">{{ selectedPhone?.description }}</p>

      <h3>Technical Specifications</h3>
      <p><strong>Brand:</strong> {{ selectedPhone?.brand }}</p>
      <p><strong>Model:</strong> {{ selectedPhone?.name }}</p>

      
      <div v-if="selectedPhone?.color.length > 0" class="color-selection">
        <label>Select Color:</label>
        <div class="colors">
          <div 
            v-for="color in selectedPhone.color" 
            :key="color" 
            :style="{ backgroundColor: color }" 
            class="color-circle"
            @click="selectedColor = color"
            :class="{'selected': selectedColor === color}"
          ></div>
        </div>
      </div>


      <div v-if="selectedPhone?.storageSizes.length > 0" class="storage-selection">
        <label>Select Storage Size:</label>
        <div class="storage-options">
          <div 
            v-for="storage in selectedPhone.storageSizes" 
            :key="storage" 
            class="storage-option"
            @click="selectStorage(storage)"
            :class="{'selected': selectedStorage === storage}"
          >
            {{ storage }}
          </div>
        </div>
      </div>

      <button @click="addToCart" class="add-to-cart-btn" :disabled="!selectedColor || !selectedStorage || selectedPhone?.stock <= 0">
        Add to Cart
      </button>
    </div>
  </el-dialog>
</template>


<script>
import { phoneService } from '@/services/phoneService';
import { cartService } from '@/services/cartService';

export default {
  data() {
    return {
      phones: [],
      showModal: false,
      selectedPhone: null,
      selectedColor: null,
      selectedStorage: null,
      price: null,
    };
  },
  mounted() {
    this.fetchPhones();
  },
  methods: {
    fetchPhones() {
      phoneService.getPhones()
        .then(data => {
          this.phones = data;
        })
        .catch(error => {
          console.error("Error fetching phones:", error);
        });
    },
    viewDetails(phone) {
      this.selectedPhone = phone;
      this.selectedColor = null;
      this.selectedStorage = null;
      this.price = parseFloat(phone.price); 
      this.showModal = true;
    },
    closeModal() {
      this.showModal = false;
      this.selectedPhone = null;
    },
    selectStorage(storage) {
      this.selectedStorage = storage;
      this.updatePrice(); 
    },
    updatePrice() {
      if (this.selectedPhone && this.selectedStorage) {

        const storagePrice = this.selectedPhone.storagePrices.find(
          price => price.includes(this.selectedStorage)
        );

        if (storagePrice) {
       
          const priceValue = storagePrice.split(":")[1].trim();
          this.price = parseFloat(priceValue); 
        }
      }
    },
    async addToCart() {
      if (!this.selectedColor || !this.selectedStorage || this.selectedPhone?.stock <= 0) return;

      const cartData = {
        phoneId: this.selectedPhone.id,
        quantity: 1,
        color: this.selectedColor,
        storageSize: this.selectedStorage
      };

      try {
        await cartService.addToCart(cartData);
        alert("Added to Cart!");
        this.showModal = false;
      } catch (error) {
        console.error("Error adding to cart:", error);
      }
    }
  }
};
</script>


<style scoped>

.phone-list {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: space-around;
}

.phone-card {
  width: 300px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  background-color: #fff;
  transition: all 0.3s ease-in-out;
  padding: 20px;
  text-align: center;
}

.phone-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
}

.phone-image {
  width: 100%;
  height: 370px;
  object-fit: cover;
  border-radius: 10px;
}

.phone-info {
  margin-top: 15px;
}

.phone-name {
  font-size: 1.5rem;
  font-weight: bold;
  color: #333;
}

.phone-price {
  font-size: 1.2rem;
  color: #007BFF;
  margin-top: 10px;
}

.view-details-btn {
  margin-top: 15px;
  padding: 10px 20px;
  background-color: #007BFF;
  color: #fff;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1rem;
}

.view-details-btn:hover {
  background-color: #0056b3;
}

/* Modal Styling */
.modal-header {
  text-align: center;
  font-size: 1.2rem; /* Further reduced header font */
  font-weight: bold;
  margin-bottom: 5px; /* Minimized margin */
}

.phone-modal-content {
  text-align: center;
  max-height: 450px; /* Reduced max height */
  padding: 10px;
  overflow: hidden; /* Hide overflow to prevent scrolling */
}

.modal-image {
  width: 100%;
  max-height: 200px; /* Reduced image size */
  object-fit: contain;
  border-radius: 8px;
  margin-bottom: 10px; /* Reduced margin */
}

.modal-price {
  font-size: 1.1rem; /* Smaller price font */
  font-weight: bold;
  color: #007BFF;
  margin-top: 5px; /* Reduced margin */
}

.modal-description {
  text-align: center;
  line-height: 1.3;
  margin: 5px 0;
  font-size: 0.9rem; /* Further reduced font size */
  max-width: 90%;
  margin-left: auto;
  margin-right: auto;
}

.color-selection, .storage-selection {
  margin-top: 5px; /* Further reduced margin */
  text-align: center;
}

.colors, .storage-options {
  display: flex;
  justify-content: center;
  gap: 8px; /* Reduced gap */
  margin-top: 5px;
}

.color-circle {
  width: 18px; /* Smaller color circle */
  height: 18px;
  border-radius: 50%;
  border: 2px solid #ddd;
  cursor: pointer;
}

.color-circle.selected {
  border: 3px solid #007BFF;
  box-shadow: 0 0 5px rgba(0, 123, 255, 0.6);
}

.storage-option {
  padding: 6px 6px; /* Smaller padding */
  background-color: #f0f0f0;
  border-radius: 5px;
  cursor: pointer;
  font-weight: bold;
  font-size: 0.9rem; /* Smaller font size */
}

.storage-option.selected {
  background-color: #007BFF;
  color: #fff;
}

.add-to-cart-btn {
  margin-top: 10px; /* Reduced margin */
  padding: 8px 6px;
  background-color: #28a745;
  color: #fff;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem; /* Smaller button text */
  width: 100%;
  max-width: 250px; /* Max-width for the button */
}

.add-to-cart-btn:hover {
  background-color: #218838;
}

.add-to-cart-btn:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

</style>
