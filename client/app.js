angular.module("bookApp", [])
.controller("BookController", function ($http) {
  var vm = this;
  const API = "http://localhost:5000/books";

  vm.books = [];
  vm.bookForm = {};
  vm.editIndex = null;

  vm.loadBooks = function () {
    $http.get(API).then((res) => {
      vm.books = res.data;
    });
  };

  vm.addBook = function () {
    $http.post(API, vm.bookForm).then((res) => {
      vm.books.push(res.data);
      vm.bookForm = {};
    });
  };

  vm.editBook = function (index) {
    vm.bookForm = angular.copy(vm.books[index]);
    vm.editIndex = vm.books[index].id;
  };

  vm.updateBook = function () {
    $http.put(`${API}/${vm.editIndex}`, vm.bookForm).then(() => {
      vm.loadBooks();
      vm.bookForm = {};
      vm.editIndex = null;
    });
  };

  vm.deleteBook = function (id) {
    $http.delete(`${API}/${id}`).then(() => {
      vm.loadBooks();
    });
  };

  vm.cancelEdit = function () {
    vm.bookForm = {};
    vm.editIndex = null;
  };

  vm.loadBooks();
});