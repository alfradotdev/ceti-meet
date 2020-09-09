import React from 'react';
import { withStyles } from '@material-ui/core/styles';
import PropTypes from 'prop-types';
import DialogTitle from '@material-ui/core/DialogTitle';
import Grid from '@material-ui/core/Grid';

const NuupTitle = () =>
{
	return (
		<Grid container md={12}>
			<DialogTitle style={{ paddingLeft: '10px', paddingBottom: '-0', paddingTop: 0 }}>
				<h2>{window.currentMeetDescription ? window.currentMeetDescription : (window.config.title ? window.config.title : 'CETI Meet')}</h2>
			</DialogTitle>
		</Grid>
	);
};

NuupTitle.propTypes = {
	classes : PropTypes.object.isRequired
};

export default withStyles()(NuupTitle);