(function(){

	var initUrl = 'https://rtlmd.productivity.directory/initcontent.md';

	$(document).ready(function(){
		var $textarea = $('#textbox textarea');
		var $output = $('#output');
		var savedContent = localStorage.getItem('content');
		var lastContent;

		function updatePreview(content){
			if(content !== lastContent){
				$output.html(marked(content));
				lastContent = content;
			}
		}

		$textarea.on('input', function(){
			var content = $textarea.val();
			updatePreview(content);
			localStorage.setItem('content', content);
		});

		if(savedContent !== null){
			$textarea.val(savedContent);
			updatePreview($textarea.val());
		}else{
			$.get(initUrl)
			.done(function( data ) {
				// Do not overwrite edits made while the sample was loading.
				if(lastContent === undefined){
					$textarea.val(data);
					updatePreview($textarea.val());
				}
			});
		}

		$textarea.autogrow();
	});

}());


(function(i,s,o,g,r,a,m){i['GoogleAnalyticsObject']=r;i[r]=i[r]||function(){
(i[r].q=i[r].q||[]).push(arguments)},i[r].l=1*new Date();a=s.createElement(o),
m=s.getElementsByTagName(o)[0];a.async=1;a.src=g;m.parentNode.insertBefore(a,m)
})(window,document,'script','//www.google-analytics.com/analytics.js','ga');

ga('create', 'UA-55991804-1', 'auto');
ga('send', 'pageview');
