(function(){

	var initUrl = 'https://rtlmd.productivity.directory/initcontent.md';

	function renderMarkdown() {
		var content = $('textarea').val();
		if (typeof localStorage !== 'undefined') {
			localStorage['content'] = content;
		}
		if (typeof marked !== 'undefined') {
			$('#output').html(marked(content || ''));
		}
	}

	$(document).ready(function(){
		if(localStorage!='' && localStorage['content']!=null){
			$('textarea').val(localStorage['content']);
			renderMarkdown();
		}else{
			$.get(initUrl)
			.done(function( data ) {
				$('textarea').val(data);
				renderMarkdown();
			});
		}

		$('textarea').autogrow();
		renderMarkdown();

		$('textarea').on('input propertychange', function(){
			renderMarkdown();
		});

		setInterval(function(){
			renderMarkdown();
		}, 3000);

		$('#btn-print').on('click', function(e){
			e.preventDefault();
			renderMarkdown();
			window.print();
		});
	});

}());


(function(i,s,o,g,r,a,m){i['GoogleAnalyticsObject']=r;i[r]=i[r]||function(){
(i[r].q=i[r].q||[]).push(arguments)},i[r].l=1*new Date();a=s.createElement(o),
m=s.getElementsByTagName(o)[0];a.async=1;a.src=g;m.parentNode.insertBefore(a,m)
})(window,document,'script','//www.google-analytics.com/analytics.js','ga');

ga('create', 'UA-55991804-1', 'auto');
ga('send', 'pageview');
