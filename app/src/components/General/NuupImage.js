import React, { useState } from 'react';
import { withStyles } from '@material-ui/core/styles';
import PropTypes from 'prop-types';
import Grid from '@material-ui/core/Grid/Grid';

const styles = (theme) =>
	({
		nuupImage : {
			'backgroundImage'     : 'var(--nuup_image)',
			'background-size'     : 'contain',
			'background-repeat'   : 'no-repeat',
			'background-position' : 'top top',
			'height'             	: '500px',
			'margin-top'       			: '0px',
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