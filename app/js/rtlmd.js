(function(){

    var initUrl = 'https://rtlmd.productivity.directory/initcontent.md';

    $(document).ready(function(){
        
        var themeToggleBtn = $('#theme-toggle');
        var htmlElement = document.documentElement;
        
        var currentTheme = localStorage.getItem('theme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

        if (currentTheme === 'dark') {
            themeToggleBtn.text('☀️ Light Mode');
        } else {
            themeToggleBtn.text('🌙 Dark Mode');
        }

        themeToggleBtn.on('click', function() {
            htmlElement.classList.toggle('dark-mode');
            
            if (htmlElement.classList.contains('dark-mode')) {
                localStorage.setItem('theme', 'dark');
                themeToggleBtn.text('☀️ Light Mode');
            } else {
                localStorage.setItem('theme', 'light');
                themeToggleBtn.text('🌙 Dark Mode');
            }
        });

        if(localStorage!='' && localStorage['content']!=null){
            $('textarea').val(localStorage['content']);
        }else{
            $.get(initUrl)
            .done(function( data ) {
                $('textarea').val(data);
            });
        }
		

        $('textarea').autogrow();

       	var content = $('textarea').val();

        $('#output').html(marked(content));

        setInterval(function(){
            var content = $('textarea').val();
            localStorage['content'] = content;
        	$('#output').html(marked(content));
        }, 3000);
    });

}());


(function(i,s,o,g,r,a,m){i['GoogleAnalyticsObject']=r;i[r]=i[r]||function(){
(i[r].q=i[r].q||[]).push(arguments)},i[r].l=1*new Date();a=s.createElement(o),
m=s.getElementsByTagName(o)[0];a.async=1;a.src=g;m.parentNode.insertBefore(a,m)
})(window,document,'script','//www.google-analytics.com/analytics.js','ga');

ga('create', 'UA-55991804-1', 'auto');
ga('send', 'pageview');
