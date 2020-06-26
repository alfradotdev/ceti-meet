import React from 'react';
import { withStyles } from '@material-ui/core/styles';
import PropTypes from 'prop-types';
import Grid from '@material-ui/core/Grid/Grid';

const styles = (theme) =>
	({
		nuupImage : {
			'backgroundColor'     : '#f6f6f8',
			'backgroundImage'     : 'var(--nuup_image)',
			'background-size'     : 'contain',
			'background-repeat'   : 'no-repeat',
			'height'             	: '500px',
			'margin-top'       			: '0px',
			'border'            		: 'solid',
			'border-color'      		: '#cfcfd7',
			'background-position' : 'center',
			'border-radius'     		: '5px',
			'-webkit-box-shadow'  : '16px 15px 12px -5px rgba(107,107,107,0.53)',
			'-moz-box-shadow'     : '16px 15px 12px -5px rgba(107,107,107,0.53)',
			'box-shadow'          : '16px 15px 12px -5px rgba(107,107,107,0.53)'
		}
	});

const NuupImage = () =>
{
	return (
		<Grid container item md={12} style={styles().nuupImage}/>
	);
};

NuupImage.propTypes = {
	classes : PropTypes.object.isRequired
};

export default withStyles(styles)(NuupImage);