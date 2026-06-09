new Vue({
    el: '#app',
    data: {
        x: 0,
        y: 0
    },
    methods: {
        MouseCoordinateViewer: function (event) {
            this.x = event.clientX;
            this.y = event.clientY;
        },
        Reset: function () {
            this.x = 0;
            this.y = 0;
        }
    }
});