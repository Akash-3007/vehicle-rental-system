// Initialize Firebase (Replace with your Firebase config values)
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    databaseURL: "https://YOUR_PROJECT.firebaseio.com",
    projectId: "YOUR_PROJECT"
};
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

angular.module('rentalApp', [])
.controller('mainCtrl', function($scope, $timeout) {
    $scope.user = {};
    $scope.dataList = [];

    // Fetch Data
    db.ref('users').on('value', function(snapshot) {
        $timeout(function() {
            $scope.dataList = snapshot.val() ? Object.values(snapshot.val()) : [];
        });
    });

    // Submit Data
    $scope.submitData = function() {
        const newRef = db.ref('users').push();
        newRef.set({
            name: $scope.user.name,
            email: $scope.user.email
        }).then(() => {
            $scope.$apply(() => {
                $scope.message = "Data saved successfully!";
                $scope.user = {}; 
            });
        });
    };
});