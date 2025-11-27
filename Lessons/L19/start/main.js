const mountedApp = Vue.createApp({
  data() {
    return {
      panjang: 0,
      lebar: 0,
      luas: 0,
    };
  },
  watch: {
    panjang(value) {
      this.luas = value * this.lebar;
    },
    lebar(value) {
      this.luas = value * this.panjang;
    },
  },
}).mount("#app");
