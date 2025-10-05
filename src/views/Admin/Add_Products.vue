<script setup>
import { ref } from "vue";
import { phoneService } from "../../services/phoneService";
import { ElMessage } from "element-plus";

const phone = ref({
  name: "",
  brand: "",
  price: "",
  color: "",
  storageSizes: "",
  storagePrices: "",
  description: ""
});

const imageFile = ref(null);

const handleFileUpload = (file) => {
  imageFile.value = file.raw;
};

const addPhone = async () => {
  if (!phone.value.name || !phone.value.brand || !phone.value.price || !phone.value.storageSizes || !phone.value.storagePrices) {
    ElMessage.error("Please fill in all required fields.");
    return;
  }
  
  try {
 
    const storageSizesArray = phone.value.storageSizes.split(",");
    const storagePricesArray = phone.value.storagePrices.split(",");

   
    if (storageSizesArray.length !== storagePricesArray.length) {
      throw new Error("Storage sizes and prices must have the same number of items.");
    }

    const addedPhone = await phoneService.addPhone({
      ...phone.value,
      storageSizes: storageSizesArray, 
      storagePrices: storagePricesArray  
    });
    const phoneId = addedPhone.id;
    if (!phoneId) {
      throw new Error("Phone ID is missing from response!");
    }
    if (imageFile.value) {
      const formData = new FormData();
      formData.append("image", imageFile.value);
      await phoneService.addImage(phoneId, formData);
    }
    ElMessage.success("Phone and image added successfully!");
    phone.value = { name: "", brand: "", price: "", color: "", storageSizes: "", storagePrices: "", description: "" };
    imageFile.value = null;
  } catch (error) {
    ElMessage.error(error.message || "An error occurred.");
  }
};
</script>

<template>
  <el-card class="box-card">
    <h2>Add New Phone</h2>
    <el-form @submit.prevent="addPhone" label-position="top">
      <el-form-item label="Phone Name" required>
        <el-input v-model="phone.name" placeholder="Enter phone name" />
      </el-form-item>
      <el-form-item label="Brand" required>
        <el-input v-model="phone.brand" placeholder="Enter brand" />
      </el-form-item>
      <el-form-item label="Price" required>
        <el-input v-model.number="phone.price" placeholder="Enter price" type="number" />
      </el-form-item>
      <el-form-item label="Color">
        <el-input v-model="phone.color" placeholder="Enter color" />
      </el-form-item>
      <el-form-item label="Storage Sizes" required>
        <el-input v-model="phone.storageSizes" placeholder="e.g., 64GB, 128GB" />
      </el-form-item>
      <el-form-item label="Storage Prices" required>
        <el-input v-model="phone.storagePrices" placeholder="e.g., 200, 250" />
      </el-form-item>
      <el-form-item label="Description">
        <el-input v-model="phone.description" type="textarea" placeholder="Enter description" />
      </el-form-item>
      <el-form-item label="Upload Image">
        <el-upload
          class="upload-demo"
          action=""
          :auto-upload="false"
          :show-file-list="true"
          :on-change="handleFileUpload"
          accept="image/*"
        >
          <el-button type="primary">Select Image</el-button>
        </el-upload>
      </el-form-item>
      <el-form-item>
        <el-button type="success" native-type="submit">Add Phone</el-button>
      </el-form-item>
    </el-form>
  </el-card>
</template>


<style scoped>
.box-card {
  width: 500px;
  margin: auto;
  padding: 20px;
}
</style>