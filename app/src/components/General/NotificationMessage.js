import React from 'react';
import Alert from '@material-ui/lab/Alert';
import Snackbar from '@material-ui/core/Snackbar';

export default function SimplePopover(options)
{
	 const [ open, setOpen ] = React.useState(true);

	 const handleClose = (event, reason) =>
	{
		if (reason === 'clickaway')
		{
		  	return;
		}

		setOpen(false);
	};

	 if (options.open)
	 {
	 	setOpen(true);
	 }

	return (
		<Snackbar open={open} autoHideDuration={2000} onClose={handleClose}>
			<Alert onClose={handleClose} severity='success'>
				{options.message}
			</Alert>
		</Snackbar>
	);
}
